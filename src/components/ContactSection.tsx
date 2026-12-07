"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Clock,
} from "lucide-react";
import { getWhatsAppUrl, servicesList, siteConfig } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    service: servicesList[0]?.title ?? "Website Development",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message =
        "Please share a brief overview of your project (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        ok: boolean;
        message?: string;
        errors?: FormErrors;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setStatus("error");
        setServerMessage(
          payload.message || "Something went wrong. Please try again or use WhatsApp."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        payload.message ||
          "Thank you! Your message has been received. You can also reach out directly on WhatsApp."
      );
    } catch {
      setStatus("error");
      setServerMessage(
        "Unable to send right now. Please connect directly via WhatsApp or email."
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard access unavailable in restricted contexts
    }
  };

  const whatsappDirectHref = getWhatsAppUrl();
  const whatsappWithFormHref = getWhatsAppUrl(
    `Hi Muhammed Sadique, I'm ${form.name || "reaching out"} regarding ${form.service}. ${
      form.message || ""
    }`.trim()
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-white/[0.06] bg-[#08090D] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-96 w-96 rounded-full bg-[#4263FF]/14 blur-[150px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div id="contact-heading">
          <SectionHeading
            eyebrow="LET'S TALK"
            title="Have a project or brand idea in mind?"
            description="Send a message with your goals or start a quick conversation directly on WhatsApp."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editable Direct Contact Details + WhatsApp CTA */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <Reveal className="space-y-4">
              {/* WhatsApp Primary Direct Card */}
              <div className="relative overflow-hidden rounded-2xl border border-[#4263FF]/35 bg-gradient-to-br from-[#111318] via-[#111318] to-[#4263FF]/15 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#4263FF]/35 bg-[#4263FF]/15 px-3 py-1 font-mono text-[11px] font-medium text-[#9DB1FF]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4263FF]" />
                    Fastest Response
                  </span>
                  <MessageCircle
                    className="h-5 w-5 text-[#4263FF]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  Chat on WhatsApp
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  Prefer instant messaging? Start a direct conversation to
                  discuss timelines, creative direction, or website scope.
                </p>
                <p className="mt-3 font-mono text-xs text-white/75">
                  {siteConfig.contact.whatsappDisplay}
                </p>
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#4263FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(66,99,255,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5372FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4263FF]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              {/* Editable Contact Metadata Cards */}
              <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-[#111318] p-6">
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#08090D] text-[#4263FF]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
                        Email (Editable)
                      </p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-sm font-medium text-white transition-colors hover:text-[#9DB1FF]"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-[#08090D] px-3 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-[#4263FF]/50 hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3.5 border-b border-white/[0.06] py-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#08090D] text-[#4263FF]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
                      Location
                    </p>
                    <p className="text-sm font-medium text-white">
                      {siteConfig.contact.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 pt-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#08090D] text-[#4263FF]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
                      Response Window
                    </p>
                    <p className="text-sm font-medium text-white">
                      {siteConfig.contact.responseTime}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-white/[0.08] bg-[#111318] p-6 sm:p-9">
                {status === "success" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col items-start gap-5 py-8"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        Inquiry Sent Successfully
                      </h3>
                      <p className="mt-2 max-w-lg text-base leading-relaxed text-[#A1A1AA]">
                        {serverMessage}
                      </p>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-3">
                      <a
                        href={whatsappWithFormHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#4263FF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5372FF]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Also Continue on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setStatus("idle");
                          setForm({
                            name: "",
                            email: "",
                            service:
                              servicesList[0]?.title ?? "Website Development",
                            message: "",
                          });
                        }}
                        className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/[0.05]"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-white"
                        >
                          Your Name <span className="text-[#4263FF]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) {
                              setErrors({ ...errors, name: undefined });
                            }
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "contact-name-error" : undefined
                          }
                          placeholder="e.g. Alex Rivera"
                          className={`mt-2 w-full rounded-xl border bg-[#08090D] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-colors focus:outline-none ${
                            errors.name
                              ? "border-rose-500/70 focus:border-rose-400"
                              : "border-white/10 focus:border-[#4263FF]"
                          }`}
                        />
                        {errors.name ? (
                          <p
                            id="contact-name-error"
                            className="mt-1.5 text-xs text-rose-400"
                          >
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-white"
                        >
                          Email Address <span className="text-[#4263FF]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) {
                              setErrors({ ...errors, email: undefined });
                            }
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
                          placeholder="you@example.com"
                          className={`mt-2 w-full rounded-xl border bg-[#08090D] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-colors focus:outline-none ${
                            errors.email
                              ? "border-rose-500/70 focus:border-rose-400"
                              : "border-white/10 focus:border-[#4263FF]"
                          }`}
                        />
                        {errors.email ? (
                          <p
                            id="contact-email-error"
                            className="mt-1.5 text-xs text-rose-400"
                          >
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-medium text-white"
                      >
                        Service Interest
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={form.service}
                        onChange={(e) =>
                          setForm({ ...form, service: e.target.value })
                        }
                        className="mt-2 w-full rounded-xl border border-white/10 bg-[#08090D] px-4 py-3 text-sm text-white transition-colors focus:border-[#4263FF] focus:outline-none"
                      >
                        {servicesList.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Full Brand & Digital Package">
                          Full Brand &amp; Digital Package
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-white"
                      >
                        Project Details <span className="text-[#4263FF]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) {
                            setErrors({ ...errors, message: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        placeholder="Tell me about your goals, timeline, and what you'd like to create..."
                        className={`mt-2 w-full resize-y rounded-xl border bg-[#08090D] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-colors focus:outline-none ${
                          errors.message
                            ? "border-rose-500/70 focus:border-rose-400"
                            : "border-white/10 focus:border-[#4263FF]"
                        }`}
                      />
                      {errors.message ? (
                        <p
                          id="contact-message-error"
                          className="mt-1.5 text-xs text-rose-400"
                        >
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    {status === "error" && serverMessage ? (
                      <div
                        role="alert"
                        className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
                      >
                        {serverMessage}
                      </div>
                    ) : null}

                    <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#4263FF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(66,99,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5372FF] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {status === "submitting"
                            ? "Sending Inquiry..."
                            : "Send Message"}
                        </span>
                      </button>

                      <span className="font-mono text-xs text-[#A1A1AA]">
                        Direct · No spam, ever.
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
