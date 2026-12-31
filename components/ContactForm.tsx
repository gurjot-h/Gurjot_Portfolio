"use client";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <a href={`mailto:${email}`} className="h1" style={{ textDecoration: "none", wordBreak: "break-all" }}>{email}</a>
      <button className="btn btn--ghost" style={{ justifySelf: "start" }} onClick={async () => { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
        {copied ? "Copied ✓" : "Copy email"}
      </button>
    </div>
  );
}

/** No backend needed: opens the visitor's email app with the message filled in.
 *  To receive messages directly instead, swap the submit handler for a service like Formspree or a Next.js route handler. */
export function ContactForm({ email }: { email: string }) {
  const [form, setForm] = useState({ name: "", from: "", message: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });
  return (
    <form
      className="glass card"
      style={{ display: "grid", gap: 20 }}
      onSubmit={(e) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Portfolio — message from ${form.name}`);
        const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.from})`);
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      }}
    >
      <label className="field"><span className="label-s">Name</span><input required value={form.name} onChange={set("name")} autoComplete="name" /></label>
      <label className="field"><span className="label-s">Email</span><input required type="email" value={form.from} onChange={set("from")} autoComplete="email" /></label>
      <label className="field"><span className="label-s">Message</span><textarea required rows={5} value={form.message} onChange={set("message")} /></label>
      <button className="btn btn--primary" type="submit" style={{ justifySelf: "start" }}>Send transmission <span aria-hidden>→</span></button>
    </form>
  );
}
