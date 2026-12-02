import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body ?? {};

    // Validation
    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof phone !== "string" ||
      !phone.trim() ||
      typeof service !== "string" ||
      !service.trim() ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "All fields (name, email, phone, service, message) are required." },
        { status: 400 }
      );
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailOk) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const saved = await db.contactMessage.create({
      data: {
        name: name.trim().slice(0, 120),
        email: email.trim().toLowerCase().slice(0, 160),
        phone: phone.trim().slice(0, 40),
        service: service.trim().slice(0, 120),
        message: message.trim().slice(0, 4000),
      },
    });

    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch (err) {
    console.error("[contact] failed to save message:", err);
    return NextResponse.json(
      { error: "We could not send your message right now. Please try WhatsApp or call us instead." },
      { status: 500 }
    );
  }
}
