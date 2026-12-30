"use client";

import { useId, useState } from "react";

const SUBJECTS = ["Correction", "Suggest a character", "Privacy question", "Other"] as const;
const MAX_MESSAGE = 2000;

/**
 * Prepares an email in the visitor's own email app via a mailto: link.
 * Nothing is submitted to this website, and no success message is shown,
 * because we cannot know whether the visitor actually sends the email.
 */
export default function MailtoForm({ email }: { email: string }) {
  const [subject, setSubject] = useState<(typeof SUBJECTS)[number]>("Correction");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [prepared, setPrepared] = useState(false);
  const subjectId = useId();
  const messageId = useId();
  const errorId = useId();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (trimmed.length < 10) {
      setError("Please write a message of at least 10 characters.");
      setPrepared(false);
      return;
    }
    setError("");
    const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(trimmed)}`;
    window.location.href = href;
    setPrepared(true);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="card mt-6 space-y-4 p-5">
      <div>
        <label htmlFor={subjectId} className="field-label">Topic</label>
        <select id={subjectId} className="field" value={subject} onChange={(e) => setSubject(e.target.value as (typeof SUBJECTS)[number])}>
          {SUBJECTS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={messageId} className="field-label">Message</label>
        <textarea
          id={messageId}
          className="field min-h-36"
          value={message}
          maxLength={MAX_MESSAGE}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        <p className="mt-1 text-xs text-muted">{message.length}/{MAX_MESSAGE} characters</p>
        {error && (
          <p id={errorId} role="alert" className="mt-1 text-sm font-semibold text-danger">{error}</p>
        )}
      </div>
      <button type="submit" className="btn btn-primary">Open in my email app</button>
      <p aria-live="polite" className="text-sm text-muted">
        {prepared
          ? "Your email app should now open with a draft. The message is only sent if you press Send there. If nothing opened, email us directly at the address above."
          : "This form does not send anything itself. It opens a draft in your own email app, which you then send."}
      </p>
    </form>
  );
}
