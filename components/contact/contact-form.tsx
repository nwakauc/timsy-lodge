"use client";

import { whatsappMessageHref } from "@/lib/whatsapp";

export function ContactForm() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    window.location.assign(
      whatsappMessageHref(`Hi Timcy Lodge, I have an enquiry.\n\nName: ${form.get("name")}\nEmail: ${form.get("email")}\n\nMessage: ${form.get("message")}`)
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-[2rem] border border-border bg-surface p-6 shadow-card sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-foreground">
          Name
          <input required name="name" type="text" className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm" />
        </label>
        <label className="text-sm font-medium text-foreground">
          Email
          <input required name="email" type="email" className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm" />
        </label>
      </div>
      <label className="text-sm font-medium text-foreground">
        Message
        <textarea required name="message" rows={5} className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm" />
      </label>
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-7 text-sm font-medium text-white shadow-soft transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        Continue on WhatsApp
      </button>
      <p className="text-xs text-muted">WhatsApp will open with your enquiry prefilled for review before sending.</p>
    </form>
  );
}
