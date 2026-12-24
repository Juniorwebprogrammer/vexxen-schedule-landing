"use client";

import { CalendarClock, Check, Eye, Send, Star, type LucideIcon } from "lucide-react";
import { useState, type FormEvent } from "react";
import { sendContactMessage } from "@/app/actions/contact";
import { CONTACT_LIMITS, validateContactMessage } from "@/application/submit-contact-message";
import type { ContactField, ContactFieldErrors } from "@/domain/types";

const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Eye, title: "A demo for your business", text: "We'll walk you through a booking, from the client's phone to your waiting room." },
  { icon: CalendarClock, title: "Setting up your calendar", text: "Services, opening hours and team, so clients only see times you can actually take." },
  { icon: Star, title: "Choosing a plan", text: "Tell us how many people take appointments and we'll point you to the right one." },
];

const inputBase =
  "mt-1.5 w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-mist/40 transition-all focus:outline-none focus:ring-4";

const inputClasses = (hasError: boolean) =>
  `${inputBase} ${hasError ? "border-red-400 focus:border-red-500 focus:ring-red-500/15" : "border-white/10 focus:border-accent focus:ring-accent/20"}`;

const labelClass = "block text-sm font-medium text-mist";
const required = <span className="text-accent">*</span>;

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  function updateField(field: ContactField, value: string) {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (fieldErrors[field]) setFieldErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);

    const { errors } = validateContactMessage(form);
    if (Object.keys(errors).length > 0) return setFieldErrors(errors);

    setStatus("sending");
    try {
      const result = await sendContactMessage(form);
      if (result.ok) return setStatus("sent");
      setFieldErrors(result.fieldErrors ?? {});
      setFormError(result.error);
    } catch {
      setFormError("We couldn't send your message. Check your connection and try again.");
    }
    setStatus("idle");
  }

  const field = (name: ContactField) => ({
    id: `contact-${name}`,
    name,
    value: form[name],
    maxLength: CONTACT_LIMITS[name].max,
    "aria-invalid": Boolean(fieldErrors[name]),
    "aria-describedby": fieldErrors[name] ? `contact-${name}-error` : undefined,
    className: inputClasses(Boolean(fieldErrors[name])),
    onChange: (event: { target: { value: string } }) => updateField(name, event.target.value),
  });

  const errorOf = (name: ContactField) =>
    fieldErrors[name] && (
      <p id={`contact-${name}-error`} className="mt-1.5 text-xs text-red-400">
        {fieldErrors[name]}
      </p>
    );

  const sending = status === "sending";

  return (
    <section id="contact" className="on-dark relative mt-4 overflow-hidden bg-ink-deep py-24 text-white lg:py-32">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_45%_35%_at_50%_30%,rgb(215_237_183/0.12),transparent_75%)]"
      />
      <div className="shell relative grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="eyebrow inline-flex items-center gap-2 font-mono text-[11px] text-accent">
            <span aria-hidden className="h-px w-6 bg-accent/60" />
            Contact
          </p>
          <h2 className="mt-5 font-serif-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            Let&apos;s talk before <span className="gradient-accent block">your next booking.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist/70">
            Every business handles appointments differently. Tell us how yours works and we&apos;ll help you set it up.
          </p>
          <ul className="mt-10 flex flex-col gap-5">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                  <Icon aria-hidden className="size-5" />
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-mist/70">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative rounded-3xl border border-white/10 bg-linear-to-b from-white/[0.045] to-white/[0.015] p-6 shadow-2xl shadow-black/40 backdrop-blur sm:p-8">
          {status === "sent" ? (
            <div className="py-12 text-center" role="status">
              <span className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-accent/10">
                <Check aria-hidden className="size-7 text-accent" />
              </span>
              <h3 className="mb-2 text-xl font-bold">Message sent!</h3>
              <p className="text-sm text-mist/70">Thanks, {form.name.trim().split(" ")[0]}. We’ll get back to you as soon as possible.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
              {/* Campo trampa para bots: invisible para personas y lectores de pantalla */}
              <div className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(event) => setForm({ ...form, website: event.target.value })}
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Name {required}
                  </label>
                  <input {...field("name")} type="text" required autoComplete="name" placeholder="Laura Martinez" />
                  {errorOf("name")}
                </div>
                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email {required}
                  </label>
                  <input {...field("email")} type="email" required autoComplete="email" placeholder="laura@business.com" />
                  {errorOf("email")}
                </div>
              </div>
              <div>
                <label htmlFor="contact-company" className={labelClass}>
                  Company
                </label>
                <input {...field("company")} type="text" autoComplete="organization" placeholder="Your business · number of staff" />
                {errorOf("company")}
              </div>
              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Message {required}
                </label>
                <textarea
                  {...field("message")}
                  required
                  rows={5}
                  placeholder="What you offer, how you take bookings today and what hurts most…"
                  className={`${inputClasses(Boolean(fieldErrors.message))} resize-none`}
                />
                {errorOf("message")}
              </div>
              {formError && (
                <p role="alert" className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {formError}
                </p>
              )}
              <button
                type="submit"
                disabled={sending}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-sm font-bold text-ink shadow-lg shadow-accent/15 transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-70"
              >
                {sending ? (
                  <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
                ) : (
                  <Send aria-hidden className="size-4" />
                )}
                {sending ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
