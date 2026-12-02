"use client";

import { useState } from "react";
import {
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Send,
  CheckCircle2,
  Loader2,
  Clock,
} from "lucide-react";
import { COMPANY, SERVICES, WA_GENERAL, IMAGES } from "@/lib/site-data";
import { WhatsAppIcon } from "@/components/site/footer";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/motion";
import { useToast } from "@/hooks/use-toast";

interface ContactPageProps {
  prefillService?: string;
}

const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), "Building Material Enquiry", "Other"];

export function ContactPage({ prefillService }: ContactPageProps) {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: prefillService ?? SERVICE_OPTIONS[0],
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update =
    (field: keyof typeof form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", service: SERVICE_OPTIONS[0], message: "" });
      toast({
        title: "Message sent",
        description: "Thank you for contacting E&M Construction. We will get back to you shortly.",
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(message);
      toast({ title: "Could not send message", description: message, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHero
        title="Let's Talk About Your Project."
        subtitle="Call, WhatsApp or send us a message — our team is ready to help with construction services and building materials."
        image={IMAGES.industrialWorker}
        alt="Construction professional at work"
      />

      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="contact-section">
        <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-14">
          {/* Contact information */}
          <div className="min-w-0">
            <SectionHeading
              title="We're Ready When You Are."
              description="Reach us through any of the channels below — or send the form and we will respond to you as soon as possible."
            />

            <Reveal delay={0.2}>
              <ul className="mt-8 space-y-4">
                <li>
                  <a
                    href={`tel:${COMPANY.phoneRaw}`}
                    className="group flex items-center gap-4 rounded-[1.25rem] border border-black/5 bg-white p-5 shadow-[0_6px_24px_rgba(34,34,34,0.05)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(34,34,34,0.10)]"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cream text-brand">
                      <Phone className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-widest text-mutedtxt">
                        Phone
                      </span>
                      <span className="mt-0.5 block text-base font-semibold text-charcoal">
                        {COMPANY.phone}
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={WA_GENERAL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-[1.25rem] border border-black/5 bg-white p-5 shadow-[0_6px_24px_rgba(34,34,34,0.05)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(34,34,34,0.10)]"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sage text-charcoal">
                      <WhatsAppIcon className="h-5.5 w-5.5" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-widest text-mutedtxt">
                        WhatsApp
                      </span>
                      <span className="mt-0.5 block text-base font-semibold text-charcoal">
                        {COMPANY.phone}
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-[1.25rem] border border-black/5 bg-white p-5 shadow-[0_6px_24px_rgba(34,34,34,0.05)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(34,34,34,0.10)]"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-steel text-white">
                      <Instagram className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-widest text-mutedtxt">
                        Instagram
                      </span>
                      <span className="mt-0.5 block break-all text-base font-semibold text-charcoal">
                        eandm_construction_compan_ltd
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-[1.25rem] border border-black/5 bg-white p-5 shadow-[0_6px_24px_rgba(34,34,34,0.05)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(34,34,34,0.10)]"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-steel text-white">
                      <Facebook className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-widest text-mutedtxt">
                        Facebook
                      </span>
                      <span className="mt-0.5 block break-all text-base font-semibold text-charcoal">
                        E&amp;Mconstructioncompanylimited
                      </span>
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-4 rounded-[1.25rem] border border-black/5 bg-lightgrey p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-charcoal shadow-sm">
                    <MapPin className="h-5.5 w-5.5 text-brand" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-widest text-mutedtxt">
                      Location
                    </span>
                    <span className="mt-0.5 block text-base font-semibold text-charcoal">
                      Tanzania
                    </span>
                  </span>
                </li>
                <li className="flex items-center gap-4 rounded-[1.25rem] border border-black/5 bg-lightgrey p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-charcoal shadow-sm">
                    <Clock className="h-5.5 w-5.5 text-brand" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-widest text-mutedtxt">
                      Reachability
                    </span>
                    <span className="mt-0.5 block text-base font-semibold text-charcoal">
                      Monday — Saturday
                    </span>
                  </span>
                </li>
              </ul>
            </Reveal>
          </div>

          {/* Contact form */}
          <Reveal direction="left" delay={0.1} className="min-w-0">
            <div className="rounded-[1.75rem] border border-black/5 bg-white p-6 shadow-[0_16px_44px_rgba(34,34,34,0.08)] sm:p-8">
              <h3 className="text-xl font-bold text-charcoal sm:text-2xl">Send Us a Message</h3>
              <p className="mt-1.5 text-sm text-mutedtxt">
                Fill in the form below and our team will get back to you.
              </p>

              {submitted && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-2xl border border-sage bg-sage/20 p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage-deep" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-charcoal">Thank you — your message was sent.</p>
                    <p className="mt-0.5 text-sm text-mutedtxt">
                      Our team will contact you shortly. For an instant response, message us on WhatsApp.
                    </p>
                  </div>
                </div>
              )}
              {error && (
                <div role="alert" className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 grid gap-4" noValidate={false}>
                <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                  <label className="grid min-w-0 gap-1.5">
                    <span className="text-sm font-medium text-charcoal">
                      Name <span className="text-brand">*</span>
                    </span>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Your full name"
                      className="h-12 w-full min-w-0 rounded-2xl border border-black/10 bg-white px-4 text-sm outline-none transition-all placeholder:text-mutedtxt/60 focus:border-brand focus:ring-2 focus:ring-brand/25"
                    />
                  </label>
                  <label className="grid min-w-0 gap-1.5">
                    <span className="text-sm font-medium text-charcoal">
                      Email <span className="text-brand">*</span>
                    </span>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={update("email")}
                      placeholder="you@example.com"
                      className="h-12 w-full min-w-0 rounded-2xl border border-black/10 bg-white px-4 text-sm outline-none transition-all placeholder:text-mutedtxt/60 focus:border-brand focus:ring-2 focus:ring-brand/25"
                    />
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                  <label className="grid min-w-0 gap-1.5">
                    <span className="text-sm font-medium text-charcoal">
                      Phone Number <span className="text-brand">*</span>
                    </span>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      placeholder="+255 ..."
                      className="h-12 w-full min-w-0 rounded-2xl border border-black/10 bg-white px-4 text-sm outline-none transition-all placeholder:text-mutedtxt/60 focus:border-brand focus:ring-2 focus:ring-brand/25"
                    />
                  </label>
                  <label className="grid min-w-0 gap-1.5">
                    <span className="text-sm font-medium text-charcoal">
                      Service Required <span className="text-brand">*</span>
                    </span>
                    <select
                      required
                      value={form.service}
                      onChange={update("service")}
                      className="h-12 w-full min-w-0 max-w-full appearance-none rounded-2xl border border-black/10 bg-white px-4 text-sm text-charcoal outline-none transition-all focus:border-brand focus:ring-2 focus:ring-brand/25"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="grid min-w-0 gap-1.5">
                  <span className="text-sm font-medium text-charcoal">
                    Message <span className="text-brand">*</span>
                  </span>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Tell us about your project or the materials you need..."
                    className="w-full min-w-0 resize-none rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition-all placeholder:text-mutedtxt/60 focus:border-brand focus:ring-2 focus:ring-brand/25"
                  />
                </label>
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 text-sm font-semibold text-white transition-all hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
