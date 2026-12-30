"use client";

import { useId, useState } from "react";

const SUBJECTS = ["Correction", "Suggest a character", "Privacy question", "Other"] as const;
const MAX_MESSAGE = 2000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Field = "name" | "email" | "subject" | "message";
type Errors = Partial<Record<Field, string>>;

function validate(v: Record<Field, string>): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address, like name@example.com.";
  if (!v.subject) e.subject = "Please choose a topic.";
  if (v.message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
  return e;
}

/**
 * Validated contact form that prepares an email in the visitor's own email app
 * (mailto:). Nothing is submitted to this website, so it never claims a message was sent.
 * When `email` is empty (not configured yet), the form explains that and cannot be submitted.
 */
export default function MailtoForm({ email }: { email: string }) {
  const [values, setValues] = useState<Record<Field, string>>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [prepared, setPrepared] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const base = useId();
  const id = (f: Field) => `${base}-${f}`;

  const set = (f: Field, v: string) => {
    const next = { ...values, [f]: v };
    setValues(next);
    if (touched) setErrors(validate(next));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = (["name", "email", "subject", "message"] as Field[]).find((f) => errs[f]);
      if (first) document.getElementById(id(first))?.focus();
      setPrepared(false);
      return;
    }
    if (!email) {
      setBlocked(true);
      return;
    }
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`[${values.subject}] Cartoon Characters`)}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  };

  const err = (f: Field) =>
    errors[f] ? (
      <p id={`${id(f)}-err`} className="mt-1 text-sm font-semibold text-danger">{errors[f]}</p>
    ) : null;
  const aria = (f: Field) => ({ "aria-invalid": errors[f] ? true : undefined, "aria-describedby": errors[f] ? `${id(f)}-err` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-label="Contact form">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className="field-label">Name <span className="text-danger">*</span></label>
          <input id={id("name")} className="field" autoComplete="name" value={values.name} maxLength={100} onChange={(e) => set("name", e.target.value)} placeholder="Your name" {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={id("email")} className="field-label">Email <span className="text-danger">*</span></label>
          <input id={id("email")} type="email" className="field" autoComplete="email" value={values.email} maxLength={150} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" {...aria("email")} />
          {err("email")}
        </div>
      </div>
      <div>
        <label htmlFor={id("subject")} className="field-label">Topic <span className="text-danger">*</span></label>
        <select id={id("subject")} className="field" value={values.subject} onChange={(e) => set("subject", e.target.value)} {...aria("subject")}>
          <option value="">Select a topic</option>
          {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
        </select>
        {err("subject")}
      </div>
      <div>
        <label htmlFor={id("message")} className="field-label">Message <span className="text-danger">*</span></label>
        <textarea id={id("message")} className="field min-h-40" value={values.message} maxLength={MAX_MESSAGE} onChange={(e) => set("message", e.target.value)} placeholder="Write your message..." {...aria("message")} />
        <div className="flex justify-between gap-2">
          {err("message") ?? <span />}
          <p className="mt-1 text-xs text-muted">{values.message.length}/{MAX_MESSAGE}</p>
        </div>
      </div>
      <button type="submit" className="btn btn-primary w-full sm:w-auto">
        <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2z" /></svg>
        Open in my email app
      </button>
      <p aria-live="polite" className="text-sm text-muted">
        {!email
          ? blocked
            ? "Your message looks good, but it can't be sent yet: the site owner hasn't published a contact email. Nothing was sent."
            : "This form will open your email app once the site owner publishes a contact email."
          : prepared
            ? "Your email app should now open with a draft. The message is only sent if you press Send there. If nothing opened, email us directly at the address above."
            : "This form does not send anything itself. It opens a draft in your own email app, which you then send."}
      </p>
    </form>
  );
}
