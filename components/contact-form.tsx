"use client";

import { useState, type FormEvent } from "react";

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export function ContactForm() {
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [configurationMissing, setConfigurationMissing] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();

    const nextErrors: FieldErrors = {};
    if (name.length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Please enter a valid email address.";
    if (message.length < 10) nextErrors.message = "Please add a little more detail.";

    setFieldErrors(nextErrors);
    setFeedback("");
    setStatus("idle");
    setConfigurationMissing(false);
    if (Object.keys(nextErrors).length > 0) return;
    if (website) return;

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });
      const result: unknown = await response.json();
      const payload = typeof result === "object" && result !== null
        ? result as { error?: string; code?: string }
        : {};

      if (!response.ok) {
        setStatus("error");
        if (payload.code === "config_missing") {
          setConfigurationMissing(true);
          setFeedback("Email setup isn't ready yet. Please use one of these options instead.");
        } else {
          setFeedback("Couldn't send your message. Please try again or contact me on WhatsApp.");
        }
        return;
      }

      form.reset();
      setStatus("success");
      setFeedback("Thanks! Your message has been submitted.");
    } catch {
      setStatus("error");
      setFeedback("Couldn't send your message. Please try again or contact me on WhatsApp.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label>
          Your name
          <input name="name" autoComplete="name" required maxLength={100} placeholder="Name" aria-invalid={Boolean(fieldErrors.name)} />
          {fieldErrors.name ? <span className="form-field-error">{fieldErrors.name}</span> : null}
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" aria-invalid={Boolean(fieldErrors.email)} />
          {fieldErrors.email ? <span className="form-field-error">{fieldErrors.email}</span> : null}
        </label>
      </div>
      <label>
        What would you like to discuss?
        <textarea name="message" rows={5} required minLength={10} maxLength={3000} placeholder="A little context goes a long way…" aria-invalid={Boolean(fieldErrors.message)} />
        {fieldErrors.message ? <span className="form-field-error">{fieldErrors.message}</span> : null}
      </label>
      <label className="honeypot" aria-hidden="true">
        Leave this field empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="form-submit-row">
        <button className="button button-primary" type="submit" disabled={sending}>
          {sending ? "Sending..." : "Send message"} <span aria-hidden="true">↗</span>
        </button>
      </div>
      <p className={`form-feedback${status === "success" ? " form-feedback-success" : ""}`} role="status" aria-live="polite">
        {feedback}
      </p>
      {status === "error" ? (
        <div className="form-fallback-links">
          {configurationMissing ? <a href="mailto:Vishwast259@gmail.com">Email Vishwas</a> : null}
          <a href="https://wa.me/918105615747" target="_blank" rel="noreferrer">Message on WhatsApp</a>
        </div>
      ) : null}
    </form>
  );
}
