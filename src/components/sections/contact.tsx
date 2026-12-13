"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  Github,
  Linkedin,
} from "lucide-react";
import { siteConfig } from "@/lib/data";
import { validateContact, CONTACT_LIMITS, type ContactPayload, type ContactErrors } from "@/lib/contact";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Status = "idle" | "opened";
const EMPTY: ContactPayload = { name: "", email: "", subject: "", message: "" };

const contactDetails = [
  { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
  { icon: Linkedin, label: "LinkedIn", value: `${siteConfig.name}`, href: siteConfig.links.linkedin },
  {
    icon: Github,
    label: "GitHub",
    value: `@${siteConfig.links.github.split("/").pop()}`,
    href: siteConfig.links.github,
  },
  { icon: MapPin, label: "Location", value: siteConfig.location, href: undefined },
];

/** Builds a mailto: URL (and a Gmail web-compose fallback) from the form values. */
function buildMessageLinks(form: ContactPayload) {
  const subject = form.subject.trim();
  const body = [
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    "",
    form.message.trim(),
  ]
    .join("\n")
    .replace(/\r?\n/g, "\r\n"); // email clients expect CRLF line breaks

  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteConfig.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return { mailto, gmail };
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers / non-secure contexts
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-xs text-red-500 mt-1.5">
      {message}
    </p>
  );
}

export function Contact() {
  const [form, setForm] = React.useState<ContactPayload>(EMPTY);
  const [errors, setErrors] = React.useState<ContactErrors>({});
  const [touched, setTouched] = React.useState<Partial<Record<keyof ContactPayload, boolean>>>({});
  const [status, setStatus] = React.useState<Status>("idle");
  const [gmailUrl, setGmailUrl] = React.useState("");
  const [copied, setCopied] = React.useState<"idle" | "copied" | "failed">("idle");

  React.useEffect(() => {
    if (copied === "idle") return;
    const t = setTimeout(() => setCopied("idle"), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  function handleChange(field: keyof ContactPayload, value: string) {
    const next = { ...form, [field]: value };
    setForm(next);
    if (touched[field]) setErrors(validateContact(next));
  }

  function handleBlur(field: keyof ContactPayload) {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validateContact(form));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const validation = validateContact(form);
    setErrors(validation);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(validation).length > 0) return;

    // Opens the visitor's default email app with the message pre-filled.
    // The browser can't tell us whether they actually press "send" there.
    const { mailto, gmail } = buildMessageLinks(form);
    setGmailUrl(gmail);
    setStatus("opened");
    window.location.href = mailto;
  }

  const fieldProps = (field: keyof ContactPayload) => ({
    id: `contact-${field}`,
    name: field,
    value: form[field],
    onBlur: () => handleBlur(field),
    "aria-invalid": !!errors[field],
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
  });

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-28 lg:py-36 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionLabel index="06" label="Contact" />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <h2 id="contact-heading" className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15]">
              Let&apos;s talk about what you&apos;re building.
            </h2>
            <p className="mt-4 text-muted leading-relaxed max-w-md">
              Open to full-stack and software engineering roles, internships and collaborations.
              I usually reply within a day.
            </p>

            {/* Email with copy button */}
            <div className="mt-10 flex items-center gap-4">
              <a href={siteConfig.links.email} className="flex items-center gap-4 group min-w-0">
                <div className="flex items-center justify-center size-11 shrink-0 rounded-[var(--radius-sm)] bg-surface-raised border border-border text-accent-soft group-hover:border-border-strong transition-colors">
                  <Mail className="size-4.5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-2">Email</p>
                  <p className="text-sm font-medium break-all group-hover:text-accent-soft transition-colors">
                    {siteConfig.email}
                  </p>
                </div>
              </a>
              <Button
                type="button"
                variant="subtle"
                size="sm"
                className="shrink-0"
                onClick={async () => setCopied((await copyText(siteConfig.email)) ? "copied" : "failed")}
                aria-label="Copy email address"
              >
                {copied === "copied" ? <Check className="size-4 text-signal" /> : <Copy className="size-4" />}
                <span className="hidden sm:inline">{copied === "copied" ? "Copied" : "Copy"}</span>
              </Button>
            </div>
            <p role="status" aria-live="polite" className="mt-2 h-4 text-xs font-mono-tight">
              {copied === "copied" && <span className="text-signal">Email copied to clipboard.</span>}
              {copied === "failed" && <span className="text-red-500">Couldn&apos;t copy — please copy it manually.</span>}
            </p>

            <div className="mt-4 flex flex-col gap-5">
              {contactDetails.map(({ icon: Icon, label, value, href }) => {
                const external = href?.startsWith("http");
                const content = (
                  <div className="flex items-center gap-4 group">
                    <div className="flex items-center justify-center size-11 rounded-[var(--radius-sm)] bg-surface-raised border border-border text-accent-soft group-hover:border-border-strong transition-colors">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-2">{label}</p>
                      <p className="text-sm font-medium">{value}</p>
                    </div>
                  </div>
                );
                return href ? (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="w-fit"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={label}>{content}</div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-7 lg:p-9">
              <AnimatePresence mode="wait">
                {status === "opened" ? (
                  <motion.div
                    key="success"
                    role="status"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <Mail className="size-12 text-accent-soft mb-4" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="font-semibold text-lg">Your email app should be opening</h3>
                    <p className="text-sm text-muted mt-2 max-w-sm">
                      Your message is pre-filled and addressed to me — press <strong>Send</strong> in your
                      email app to deliver it. Nothing is sent until you do.
                    </p>
                    <p className="text-xs text-muted-2 mt-4 max-w-sm">
                      Nothing opened? You can{" "}
                      <a
                        href={gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-soft underline underline-offset-2"
                      >
                        write it in Gmail
                      </a>{" "}
                      or email {siteConfig.email} directly.
                    </p>
                    <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>
                      Back to the form
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-label="Contact form"
                    className="flex flex-col gap-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-name" className="text-xs font-medium text-muted mb-2 block">
                          Name
                        </label>
                        <Input
                          {...fieldProps("name")}
                          autoComplete="name"
                          maxLength={CONTACT_LIMITS.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          placeholder="Your name"
                          required
                        />
                        <FieldError id="contact-name-error" message={errors.name} />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="text-xs font-medium text-muted mb-2 block">
                          Email
                        </label>
                        <Input
                          {...fieldProps("email")}
                          type="email"
                          autoComplete="email"
                          maxLength={CONTACT_LIMITS.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          placeholder="you@example.com"
                          required
                        />
                        <FieldError id="contact-email-error" message={errors.email} />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="text-xs font-medium text-muted mb-2 block">
                        Subject
                      </label>
                      <Input
                        {...fieldProps("subject")}
                        maxLength={CONTACT_LIMITS.subject}
                        onChange={(e) => handleChange("subject", e.target.value)}
                        placeholder="What's this about?"
                        required
                      />
                      <FieldError id="contact-subject-error" message={errors.subject} />
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="text-xs font-medium text-muted mb-2 block">
                        Message
                      </label>
                      <Textarea
                        {...fieldProps("message")}
                        maxLength={CONTACT_LIMITS.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        placeholder="What are you working on?"
                        required
                      />
                      <FieldError id="contact-message-error" message={errors.message} />
                    </div>

                    <div className="flex flex-col gap-3">
                      <Button type="submit" size="lg" className="self-start">
                        Send Message <Send className="size-4" aria-hidden="true" />
                      </Button>
                      <p className="text-xs text-muted-2 max-w-md">
                        This opens your default email app with the message pre-filled, so you can review
                        and send it from your own account.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
