import { NextResponse } from "next/server";
import crypto from "crypto";
import { put } from "@vercel/blob";
import { requireAdmin } from "@/lib/auth";

const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

const VIDEO_TYPES: Record<string, string> = {
  "video/mp4": "mp4",
  "video/webm": "webm",
};

// Keep under Vercel's 4.5 MB serverless body limit and conserve free-tier Blob storage
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      {
        error:
          "Vercel Blob storage is not configured (missing BLOB_READ_WRITE_TOKEN).",
      },
      { status: 503 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "No file was selected for upload." },
        { status: 400 }
      );
    }

    const isImage = file.type in IMAGE_TYPES;
    const isVideo = file.type in VIDEO_TYPES;

    if (!isImage && !isVideo) {
      return NextResponse.json(
        {
          error:
            "Unsupported file type. Allowed formats: JPG, PNG, WebP, GIF, MP4, WebM.",
        },
        { status: 400 }
      );
    }

    if (file.size === 0) {
      return NextResponse.json(
        { error: "The selected file is empty." },
        { status: 400 }
      );
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        {
          error:
            "File size exceeds the 4 MB limit for Vercel uploads. Please compress the file and try again.",
        },
        { status: 400 }
      );
    }

    const ext = isImage ? IMAGE_TYPES[file.type] : VIDEO_TYPES[file.type];
    const pathname = `em-cms/${crypto.randomUUID()}.${ext}`;

    const blob = await put(pathname, file, {
      access: "public",
      addRandomSuffix: true,
      contentType: file.type,
    });

    return NextResponse.json({
      url: blob.url,
      mediaType: isVideo ? "video" : "image",
      pathname: blob.pathname,
    });
  } catch (err) {
    console.error("[admin/upload] Vercel Blob error:", err);
    const message =
      err instanceof Error && err.message
        ? `Upload failed: ${err.message}`
        : "Upload failed due to a storage error. Please try again.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
