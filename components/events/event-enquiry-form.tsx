"use client";

import { eventInfo } from "@/data/events";
import { whatsappMessageHref } from "@/lib/whatsapp";

export function EventEnquiryForm() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const lines = Array.from(form.entries()).map(([key, value]) => `${key}: ${value}`);
    window.location.assign(whatsappMessageHref(`Hi Timcy Lodge, I would like to enquire about an event.\n\n${lines.join("\n")}`));
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-[2rem] border border-border bg-surface p-6 shadow-card sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-foreground">
          Event type
          <select required name="eventType" className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm">
            <option value="">Select an option</option>
            {eventInfo.eventTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-foreground">
          Expected guests
          <input required name="guests" type="number" min={1} className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <label className="text-sm font-medium text-foreground">
          Preferred date
          <input required name="date" type="date" className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm" />
        </label>
        <label className="text-sm font-medium text-foreground">
          Start time
          <input required name="startTime" type="time" className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm" />
        </label>
        <label className="text-sm font-medium text-foreground">
          End time
          <input required name="endTime" type="time" className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <label className="text-sm font-medium text-foreground">
          Name
          <input required name="name" type="text" className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm" />
        </label>
        <label className="text-sm font-medium text-foreground">
          Email
          <input required name="email" type="email" className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm" />
        </label>
        <label className="text-sm font-medium text-foreground">
          Phone
          <input required name="phone" type="tel" className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm" />
        </label>
      </div>

      <label className="text-sm font-medium text-foreground">
        Notes
        <textarea name="notes" rows={4} className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm" placeholder="Tell us more about your event" />
      </label>

      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-7 text-sm font-medium text-white shadow-soft transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        Continue on WhatsApp
      </button>

      <p className="text-xs text-muted">{eventInfo.approvalNote}</p>
      <p className="text-xs text-muted">WhatsApp will open with your event details prefilled for review before sending.</p>
    </form>
  );
}
