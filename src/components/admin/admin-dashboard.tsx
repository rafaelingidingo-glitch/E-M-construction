"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  FolderKanban,
  ImageIcon,
  KeyRound,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Upload,
  Loader2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  X,
  ShieldCheck,
  MapPin,
} from "lucide-react";

export interface AdminUserView {
  id: number;
  email: string;
  name: string;
  role: string;
}

export interface AdminProjectItem {
  id: string;
  slug: string;
  name: string;
  location: string;
  category: string;
  image: string | null;
  video: string | null;
  note: string;
  published: boolean;
  sortOrder: number;
}

export interface AdminSiteImageItem {
  key: string;
  label: string;
  section: string;
  url: string;
  alt: string;
}

interface AdminDashboardProps {
  initialUser: AdminUserView;
  initialProjects: AdminProjectItem[];
  initialImages: AdminSiteImageItem[];
}

type TabId = "projects" | "images" | "account";

const CATEGORIES = ["Residential", "Commercial", "Civil Works"] as const;
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB Vercel serverless limit
const ALLOWED_MEDIA_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "video/mp4",
  "video/webm",
]);
const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

export function AdminDashboard({
  initialUser,
  initialProjects,
  initialImages,
}: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("projects");
  const [projects, setProjects] = useState<AdminProjectItem[]>(initialProjects);
  const [images, setImages] = useState<AdminSiteImageItem[]>(initialImages);
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Project modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [projName, setProjName] = useState("");
  const [projLocation, setProjLocation] = useState("Tanzania");
  const [projCategory, setProjCategory] = useState<string>("Residential");
  const [projNote, setProjNote] = useState("");
  const [projImage, setProjImage] = useState("");
  const [projVideo, setProjVideo] = useState("");
  const [projPublished, setProjPublished] = useState(true);
  const [projUploading, setProjUploading] = useState(false);
  const [projSaving, setProjSaving] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<{
    type: "uploading" | "success" | "error";
    message: string;
  } | null>(null);
  const [formStatus, setFormStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [busyProjectId, setBusyProjectId] = useState<string | null>(null);

  // Site image state
  const [busyImageKey, setBusyImageKey] = useState<string | null>(null);
  const [editingImageKey, setEditingImageKey] = useState<string | null>(null);
  const [editImageUrl, setEditImageUrl] = useState("");
  const [editImageAlt, setEditImageAlt] = useState("");

  // Account password state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [pwSaving, setPwSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  function showNotice(type: "success" | "error", text: string) {
    setBanner({ type, text });
    setTimeout(() => {
      setBanner((prev) => (prev?.text === text ? null : prev));
    }, 5000);
  }

  async function handleLogout() {
    setSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch {
      setSigningOut(false);
      showNotice("error", "Failed to sign out.");
    }
  }

  function openAddProject() {
    setEditingId(null);
    setProjName("");
    setProjLocation("Tanzania");
    setProjCategory("Residential");
    setProjNote("");
    setProjImage("");
    setProjVideo("");
    setProjPublished(true);
    setUploadStatus(null);
    setFormStatus(null);
    setModalOpen(true);
  }

  function openEditProject(p: AdminProjectItem) {
    setEditingId(p.id);
    setProjName(p.name);
    setProjLocation(p.location);
    setProjCategory(p.category);
    setProjNote(p.note);
    setProjImage(p.image ?? "");
    setProjVideo(p.video ?? "");
    setProjPublished(p.published);
    setUploadStatus(null);
    setFormStatus(null);
    setModalOpen(true);
  }

  async function handleProjectFileUpload(file: File) {
    if (projUploading || projSaving) return;
    setFormStatus(null);

    if (!ALLOWED_MEDIA_TYPES.has(file.type)) {
      setUploadStatus({
        type: "error",
        message:
          "Upload Failed: Unsupported file type. Use JPG, PNG, WebP, GIF, MP4, or WebM.",
      });
      return;
    }

    if (file.size === 0) {
      setUploadStatus({
        type: "error",
        message: "Upload Failed: The selected file is empty.",
      });
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadStatus({
        type: "error",
        message:
          "Upload Failed: File exceeds the 4 MB limit. Please compress it and try again.",
      });
      return;
    }

    setProjUploading(true);
    setUploadStatus({
      type: "uploading",
      message: `Uploading "${file.name}"...`,
    });

    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: form,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        const msg =
          data?.error ||
          (res.status === 413
            ? "File is too large (max 4 MB)."
            : `Upload failed with status ${res.status}.`);
        setUploadStatus({
          type: "error",
          message: `Upload Failed: ${msg}`,
        });
        return;
      }
      if (data.mediaType === "video") {
        setProjVideo(data.url);
        setProjImage("");
      } else {
        setProjImage(data.url);
        setProjVideo("");
      }
      setUploadStatus({
        type: "success",
        message: "Media uploaded successfully.",
      });
    } catch {
      setUploadStatus({
        type: "error",
        message:
          "Upload Failed: Network error while uploading. Please check your connection.",
      });
    } finally {
      setProjUploading(false);
    }
  }

  async function handleSaveProject(e: FormEvent) {
    e.preventDefault();
    if (projSaving || projUploading || formStatus?.type === "success") return;

    setFormStatus(null);
    const trimmedName = projName.trim();
    const trimmedNote = projNote.trim();

    if (!trimmedName) {
      setFormStatus({
        type: "error",
        message: "Project title is required.",
      });
      return;
    }
    if (trimmedName.length > 140) {
      setFormStatus({
        type: "error",
        message: "Project title must be 140 characters or fewer.",
      });
      return;
    }
    if (!trimmedNote) {
      setFormStatus({
        type: "error",
        message: "Project description is required.",
      });
      return;
    }
    if (!projImage.trim() && !projVideo.trim()) {
      setFormStatus({
        type: "error",
        message: "Please upload an image or video (or enter a valid media URL).",
      });
      return;
    }

    setProjSaving(true);
    try {
      const payload = {
        name: trimmedName,
        location: projLocation.trim() || "Tanzania",
        category: projCategory,
        note: trimmedNote,
        image: projImage.trim() || null,
        video: projVideo.trim() || null,
        published: projPublished,
      };

      const url = editingId
        ? `/api/admin/projects/${editingId}`
        : "/api/admin/projects";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setFormStatus({
          type: "error",
          message:
            data?.error ||
            `Failed to ${editingId ? "update" : "create"} project (HTTP ${res.status}).`,
        });
        return;
      }

      if (editingId) {
        setProjects((prev) =>
          prev.map((item) => (item.id === editingId ? data.project : item))
        );
        setFormStatus({
          type: "success",
          message: "Project Updated Successfully!",
        });
        showNotice("success", "Project updated successfully.");
      } else {
        setProjects((prev) => [data.project, ...prev]);
        setFormStatus({
          type: "success",
          message: "Project Created Successfully!",
        });
        showNotice("success", "Project Created Successfully!");
      }

      setTimeout(() => {
        setModalOpen(false);
        setFormStatus(null);
        setUploadStatus(null);
      }, 1100);
    } catch {
      setFormStatus({
        type: "error",
        message: "Network error while saving project. Please try again.",
      });
    } finally {
      setProjSaving(false);
    }
  }

  async function handleTogglePublish(p: AdminProjectItem) {
    setBusyProjectId(p.id);
    try {
      const res = await fetch(`/api/admin/projects/${p.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !p.published }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showNotice("error", data?.error || "Failed to update status.");
        return;
      }
      setProjects((prev) =>
        prev.map((item) => (item.id === p.id ? data.project : item))
      );
      showNotice(
        "success",
        data.project.published
          ? `"${p.name}" is now published on the website.`
          : `"${p.name}" is now hidden (draft).`
      );
    } catch {
      showNotice("error", "Network error while updating status.");
    } finally {
      setBusyProjectId(null);
    }
  }

  async function handleDeleteProject(p: AdminProjectItem) {
    if (!window.confirm(`Delete "${p.name}" permanently?`)) return;
    setBusyProjectId(p.id);
    try {
      const res = await fetch(`/api/admin/projects/${p.id}`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showNotice("error", data?.error || "Failed to delete project.");
        return;
      }
      setProjects((prev) => prev.filter((item) => item.id !== p.id));
      showNotice("success", `"${p.name}" deleted.`);
    } catch {
      showNotice("error", "Network error while deleting project.");
    } finally {
      setBusyProjectId(null);
    }
  }

  async function handleReplaceSiteImage(key: string, file: File) {
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      showNotice(
        "error",
        "Upload Failed: Please choose a JPG, PNG, WebP, or GIF image."
      );
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      showNotice(
        "error",
        "Upload Failed: Image exceeds the 4 MB limit. Please compress it and try again."
      );
      return;
    }

    setBusyImageKey(key);
    try {
      const form = new FormData();
      form.append("file", file);
      const upRes = await fetch("/api/admin/upload", {
        method: "POST",
        body: form,
      });
      const upData = await upRes.json().catch(() => ({}));
      if (!upRes.ok) {
        showNotice("error", upData?.error || "Image upload failed.");
        return;
      }
      if (upData.mediaType !== "image") {
        showNotice("error", "Please upload an image file (JPG, PNG, WebP, GIF).");
        return;
      }

      const saveRes = await fetch("/api/admin/images", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, url: upData.url }),
      });
      const saveData = await saveRes.json().catch(() => ({}));
      if (!saveRes.ok) {
        showNotice("error", saveData?.error || "Failed to save image.");
        return;
      }

      setImages((prev) =>
        prev.map((img) => (img.key === key ? saveData.image : img))
      );
      showNotice("success", "Website image updated.");
    } catch {
      showNotice("error", "Network error while updating image.");
    } finally {
      setBusyImageKey(null);
    }
  }

  async function handleSaveImageUrl(e: FormEvent, key: string) {
    e.preventDefault();
    if (!editImageUrl.trim()) {
      showNotice("error", "Image URL cannot be empty.");
      return;
    }
    setBusyImageKey(key);
    try {
      const res = await fetch("/api/admin/images", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key,
          url: editImageUrl.trim(),
          alt: editImageAlt.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showNotice("error", data?.error || "Failed to update image.");
        return;
      }
      setImages((prev) =>
        prev.map((img) => (img.key === key ? data.image : img))
      );
      setEditingImageKey(null);
      showNotice("success", "Website image updated.");
    } catch {
      showNotice("error", "Network error while updating image.");
    } finally {
      setBusyImageKey(null);
    }
  }

  async function handleChangePassword(e: FormEvent) {
    e.preventDefault();
    if (newPassword.length < 8) {
      showNotice("error", "New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      showNotice("error", "New password and confirmation do not match.");
      return;
    }

    setPwSaving(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newPassword,
          confirmPassword,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showNotice("error", data?.error || "Failed to change password.");
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      showNotice("success", "Password changed successfully.");
    } catch {
      showNotice("error", "Network error while updating password.");
    } finally {
      setPwSaving(false);
    }
  }

  const sections = Array.from(new Set(images.map((i) => i.section)));

  return (
    <div className="min-h-screen bg-lightgrey text-charcoal">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <img
              src="/em-logo.png"
              alt="E&M Construction"
              className="h-9 w-auto object-contain"
            />
            <div className="hidden sm:block">
              <p className="text-sm font-bold leading-tight text-charcoal">
                E&amp;M CMS Dashboard
              </p>
              <p className="text-xs text-mutedtxt">
                Signed in as {initialUser.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-1 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-charcoal md:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              {initialUser.role}
            </span>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-charcoal"
            >
              View Site
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              onClick={handleLogout}
              disabled={signingOut}
              className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand disabled:opacity-60"
            >
              {signingOut ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
        {/* Status Banner */}
        {banner && (
          <div
            role="status"
            className={`mb-6 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm font-medium ${
              banner.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            <span className="flex items-center gap-2">
              {banner.type === "success" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              {banner.text}
            </span>
            <button
              onClick={() => setBanner(null)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 hover:bg-black/5"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div
          className="nice-scroll mb-8 flex gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="CMS sections"
        >
          <button
            role="tab"
            aria-selected={tab === "projects"}
            onClick={() => setTab("projects")}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              tab === "projects"
                ? "bg-brand text-white shadow-sm"
                : "border border-black/10 bg-white text-charcoal hover:border-charcoal"
            }`}
          >
            <FolderKanban className="h-4 w-4" aria-hidden="true" />
            Projects ({projects.length})
          </button>
          <button
            role="tab"
            aria-selected={tab === "images"}
            onClick={() => setTab("images")}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              tab === "images"
                ? "bg-brand text-white shadow-sm"
                : "border border-black/10 bg-white text-charcoal hover:border-charcoal"
            }`}
          >
            <ImageIcon className="h-4 w-4" aria-hidden="true" />
            Site Images ({images.length})
          </button>
          <button
            role="tab"
            aria-selected={tab === "account"}
            onClick={() => setTab("account")}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              tab === "account"
                ? "bg-brand text-white shadow-sm"
                : "border border-black/10 bg-white text-charcoal hover:border-charcoal"
            }`}
          >
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            Account Settings
          </button>
        </div>

        {/* TAB 1: PROJECTS */}
        {tab === "projects" && (
          <section aria-label="Project Management">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-2xl font-bold text-charcoal">
                  Project Management
                </h1>
                <p className="mt-1 text-sm text-mutedtxt">
                  Add, edit, publish, or remove projects shown on the Homepage and Projects gallery.
                </p>
              </div>
              <button
                onClick={openAddProject}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Project
              </button>
            </div>

            {projects.length === 0 ? (
              <div className="rounded-[1.5rem] border border-black/5 bg-white p-12 text-center">
                <p className="text-sm text-mutedtxt">
                  No projects yet. Click &ldquo;Add Project&rdquo; to create your first one.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((p) => {
                  const isBusy = busyProjectId === p.id;
                  return (
                    <article
                      key={p.id}
                      className="flex flex-col overflow-hidden rounded-[1.5rem] border border-black/5 bg-white shadow-[0_6px_24px_rgba(34,34,34,0.05)]"
                    >
                      <div className="relative aspect-[16/10] w-full bg-charcoal/5">
                        {p.video ? (
                          <video
                            src={p.video}
                            muted
                            autoPlay
                            loop
                            playsInline
                            className="h-full w-full object-cover"
                          />
                        ) : p.image ? (
                          <img
                            src={p.image}
                            alt={p.name}
                            className="h-full w-full object-cover"
                          />
                        ) : null}
                        <div className="absolute left-3 top-3 flex items-center gap-2">
                          <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal shadow-sm">
                            {p.category}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider shadow-sm ${
                              p.published
                                ? "bg-emerald-600 text-white"
                                : "bg-charcoal/80 text-white"
                            }`}
                          >
                            {p.published ? "Published" : "Draft"}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <h2 className="text-base font-bold text-charcoal">
                          {p.name}
                        </h2>
                        <p className="mt-1 flex items-center gap-1 text-xs text-mutedtxt">
                          <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                          {p.location}
                        </p>
                        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-mutedtxt">
                          {p.note}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-black/5 pt-4">
                          <button
                            onClick={() => handleTogglePublish(p)}
                            disabled={isBusy}
                            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-3 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:border-charcoal disabled:opacity-50"
                          >
                            {p.published ? (
                              <>
                                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                Unpublish
                              </>
                            ) : (
                              <>
                                <Eye className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                                Publish
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => openEditProject(p)}
                            disabled={isBusy}
                            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-3 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:border-charcoal disabled:opacity-50"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProject(p)}
                            disabled={isBusy}
                            className="ml-auto inline-flex items-center gap-1 rounded-full border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                          >
                            {isBusy ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                            ) : (
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            Delete
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: SITE IMAGES */}
        {tab === "images" && (
          <section aria-label="Site Image Management">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-charcoal">
                Website Image Management
              </h1>
              <p className="mt-1 text-sm text-mutedtxt">
                Replace or update images across the Homepage, About Us, Services, and Projects pages.
              </p>
            </div>

            <div className="space-y-8">
              {sections.map((section) => (
                <div key={section}>
                  <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-mutedtxt">
                    {section}
                  </h2>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {images
                      .filter((img) => img.section === section)
                      .map((img) => {
                        const isBusy = busyImageKey === img.key;
                        const isEditing = editingImageKey === img.key;
                        return (
                          <article
                            key={img.key}
                            className="flex flex-col overflow-hidden rounded-[1.5rem] border border-black/5 bg-white shadow-[0_6px_24px_rgba(34,34,34,0.05)]"
                          >
                            <div className="relative aspect-[16/10] w-full bg-charcoal/5">
                              <img
                                src={img.url}
                                alt={img.alt}
                                className="h-full w-full object-cover"
                              />
                              {isBusy && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/45 text-white">
                                  <Loader2 className="h-6 w-6 animate-spin" />
                                </div>
                              )}
                            </div>
                            <div className="flex flex-1 flex-col p-5">
                              <h3 className="text-sm font-bold text-charcoal">
                                {img.label}
                              </h3>
                              <p className="mt-1 truncate text-xs text-mutedtxt">
                                {img.url}
                              </p>

                              {isEditing ? (
                                <form
                                  onSubmit={(e) => handleSaveImageUrl(e, img.key)}
                                  className="mt-3 space-y-2.5 border-t border-black/5 pt-3"
                                >
                                  <input
                                    type="text"
                                    value={editImageUrl}
                                    onChange={(e) => setEditImageUrl(e.target.value)}
                                    placeholder="Image URL or /path"
                                    className="w-full rounded-xl border border-black/10 bg-lightgrey px-3 py-2 text-xs outline-none focus:border-brand focus:bg-white"
                                  />
                                  <input
                                    type="text"
                                    value={editImageAlt}
                                    onChange={(e) => setEditImageAlt(e.target.value)}
                                    placeholder="Alt description"
                                    className="w-full rounded-xl border border-black/10 bg-lightgrey px-3 py-2 text-xs outline-none focus:border-brand focus:bg-white"
                                  />
                                  <div className="flex gap-2">
                                    <button
                                      type="submit"
                                      disabled={isBusy}
                                      className="rounded-full bg-brand px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-brand-dark"
                                    >
                                      Save
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setEditingImageKey(null)}
                                      className="rounded-full border border-black/10 px-3.5 py-1.5 text-xs font-semibold text-charcoal"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                </form>
                              ) : (
                                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-black/5 pt-4">
                                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-charcoal px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand">
                                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                                    Upload New
                                    <input
                                      type="file"
                                      accept="image/jpeg,image/png,image/webp,image/gif"
                                      className="sr-only"
                                      disabled={isBusy}
                                      onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) handleReplaceSiteImage(img.key, file);
                                        e.target.value = "";
                                      }}
                                    />
                                  </label>
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => {
                                      setEditingImageKey(img.key);
                                      setEditImageUrl(img.url);
                                      setEditImageAlt(img.alt);
                                    }}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-3.5 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:border-charcoal"
                                  >
                                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                                    Edit URL
                                  </button>
                                </div>
                              )}
                            </div>
                          </article>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 3: ACCOUNT SETTINGS */}
        {tab === "account" && (
          <section aria-label="Account Settings" className="max-w-xl">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-charcoal">
                Account Settings
              </h1>
              <p className="mt-1 text-sm text-mutedtxt">
                Review your admin profile and update your login password.
              </p>
            </div>

            <div className="mb-6 rounded-[1.5rem] border border-black/5 bg-white p-6 shadow-[0_6px_24px_rgba(34,34,34,0.05)]">
              <h2 className="text-sm font-bold uppercase tracking-wider text-mutedtxt">
                Signed-In Profile
              </h2>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-mutedtxt">Name</dt>
                  <dd className="font-semibold text-charcoal">{initialUser.name}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-mutedtxt">Email</dt>
                  <dd className="font-semibold text-charcoal">{initialUser.email}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-mutedtxt">Role</dt>
                  <dd className="rounded-full bg-cream px-2.5 py-0.5 text-xs font-semibold text-charcoal">
                    {initialUser.role}
                  </dd>
                </div>
              </dl>
            </div>

            <form
              onSubmit={handleChangePassword}
              className="space-y-4 rounded-[1.5rem] border border-black/5 bg-white p-6 shadow-[0_6px_24px_rgba(34,34,34,0.05)]"
            >
              <h2 className="text-base font-bold text-charcoal">
                Change Password
              </h2>

              <div>
                <label
                  htmlFor="current-pw"
                  className="block text-xs font-semibold uppercase tracking-wider text-mutedtxt"
                >
                  Current Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="current-pw"
                    type={showCurrentPw ? "text" : "password"}
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full rounded-xl border border-black/10 bg-lightgrey py-2.5 pl-4 pr-11 text-sm outline-none focus:border-brand focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPw((prev) => !prev)}
                    aria-label={
                      showCurrentPw ? "Hide current password" : "Show current password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-mutedtxt transition-colors hover:text-charcoal"
                  >
                    {showCurrentPw ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="new-pw"
                  className="block text-xs font-semibold uppercase tracking-wider text-mutedtxt"
                >
                  New Password (min 8 characters)
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="new-pw"
                    type={showNewPw ? "text" : "password"}
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full rounded-xl border border-black/10 bg-lightgrey py-2.5 pl-4 pr-11 text-sm outline-none focus:border-brand focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPw((prev) => !prev)}
                    aria-label={
                      showNewPw ? "Hide new password" : "Show new password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-mutedtxt transition-colors hover:text-charcoal"
                  >
                    {showNewPw ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="confirm-pw"
                  className="block text-xs font-semibold uppercase tracking-wider text-mutedtxt"
                >
                  Confirm New Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="confirm-pw"
                    type={showConfirmPw ? "text" : "password"}
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-xl border border-black/10 bg-lightgrey py-2.5 pl-4 pr-11 text-sm outline-none focus:border-brand focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPw((prev) => !prev)}
                    aria-label={
                      showConfirmPw
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-mutedtxt transition-colors hover:text-charcoal"
                  >
                    {showConfirmPw ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={pwSaving}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
              >
                {pwSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Updating...
                  </>
                ) : (
                  "Update Password"
                )}
              </button>
            </form>
          </section>
        )}
      </main>

      {/* Add / Edit Project Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? "Edit Project" : "Add Project"}
        >
          <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[1.75rem] bg-white p-6 shadow-2xl sm:p-8">
            <button
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-lightgrey text-charcoal hover:bg-brand hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 className="text-xl font-bold text-charcoal">
              {editingId ? "Edit Project" : "Add New Project"}
            </h2>
            <p className="mt-1 text-xs text-mutedtxt">
              Changes are saved directly to the database and appear on the website.
            </p>

            <form onSubmit={handleSaveProject} noValidate className="mt-5 space-y-4">
              {formStatus && (
                <div
                  role={formStatus.type === "error" ? "alert" : "status"}
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                    formStatus.type === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-red-200 bg-red-50 text-red-800"
                  }`}
                >
                  {formStatus.type === "success" ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{formStatus.message}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-mutedtxt">
                  Project Title
                </label>
                <input
                  type="text"
                  required
                  value={projName}
                  onChange={(e) => setProjName(e.target.value)}
                  placeholder="e.g. Modern Residential Villa"
                  className="mt-1.5 w-full rounded-xl border border-black/10 bg-lightgrey px-4 py-2.5 text-sm outline-none focus:border-brand focus:bg-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-mutedtxt">
                    Category
                  </label>
                  <select
                    value={projCategory}
                    onChange={(e) => setProjCategory(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-black/10 bg-lightgrey px-4 py-2.5 text-sm outline-none focus:border-brand focus:bg-white"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-mutedtxt">
                    Location
                  </label>
                  <input
                    type="text"
                    value={projLocation}
                    onChange={(e) => setProjLocation(e.target.value)}
                    placeholder="Tanzania"
                    className="mt-1.5 w-full rounded-xl border border-black/10 bg-lightgrey px-4 py-2.5 text-sm outline-none focus:border-brand focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-mutedtxt">
                  Description / Details
                </label>
                <textarea
                  required
                  rows={3}
                  value={projNote}
                  onChange={(e) => setProjNote(e.target.value)}
                  placeholder="Describe the scope, materials, and structural highlights..."
                  className="mt-1.5 w-full rounded-xl border border-black/10 bg-lightgrey px-4 py-2.5 text-sm outline-none focus:border-brand focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-mutedtxt">
                  Project Media (Image or Muted Video)
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand">
                    {projUploading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5" />
                    )}
                    {projUploading ? "Uploading..." : "Upload File"}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm"
                      className="sr-only"
                      disabled={projUploading}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleProjectFileUpload(file);
                        e.target.value = "";
                      }}
                    />
                  </label>
                  <span className="text-xs text-mutedtxt">
                    JPG, PNG, WebP, MP4, WebM (max 4 MB)
                  </span>
                </div>
                {uploadStatus && (
                  <div
                    role={uploadStatus.type === "error" ? "alert" : "status"}
                    className={`mt-2 flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium ${
                      uploadStatus.type === "uploading"
                        ? "border-amber-200 bg-amber-50 text-amber-800"
                        : uploadStatus.type === "success"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-red-200 bg-red-50 text-red-800"
                    }`}
                  >
                    {uploadStatus.type === "uploading" ? (
                      <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" />
                    ) : uploadStatus.type === "success" ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{uploadStatus.message}</span>
                  </div>
                )}
                <input
                  type="text"
                  value={projVideo || projImage}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val.match(/\.(mp4|webm)(\?|$)/i)) {
                      setProjVideo(val);
                      setProjImage("");
                    } else {
                      setProjImage(val);
                      setProjVideo("");
                    }
                  }}
                  placeholder="/projects/project.jpeg or uploaded URL"
                  className="mt-2.5 w-full rounded-xl border border-black/10 bg-lightgrey px-4 py-2 text-xs outline-none focus:border-brand focus:bg-white"
                />
                {(projImage || projVideo) && (
                  <div className="mt-3 overflow-hidden rounded-xl border border-black/10">
                    {projVideo ? (
                      <video
                        src={projVideo}
                        muted
                        autoPlay
                        loop
                        playsInline
                        className="aspect-[16/9] w-full object-cover"
                      />
                    ) : (
                      <img
                        src={projImage}
                        alt="Project preview"
                        className="aspect-[16/9] w-full object-cover"
                      />
                    )}
                  </div>
                )}
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-charcoal">
                <input
                  type="checkbox"
                  checked={projPublished}
                  onChange={(e) => setProjPublished(e.target.checked)}
                  className="h-4 w-4 rounded accent-brand"
                />
                Publish immediately on website
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-black/10 px-5 py-2.5 text-sm font-semibold text-charcoal hover:border-charcoal"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={
                    projSaving || projUploading || formStatus?.type === "success"
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {projSaving && <Loader2 className="h-4 w-4 animate-spin" />}
                  {projSaving
                    ? editingId
                      ? "Saving..."
                      : "Creating..."
                    : editingId
                    ? "Save Changes"
                    : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
