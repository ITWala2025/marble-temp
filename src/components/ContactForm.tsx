"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl gloss-surface p-10 text-center space-y-4">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C59B43]/15 border border-[#C59B43]/40 text-[#9A7428]">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h3 className="font-serif text-3xl font-semibold text-[#18181B]">
          Private Viewing Requested
        </h3>
        <p className="text-sm text-[#4B4842] max-w-md mx-auto">
          Thank you for contacting Marble World. Our stone concierge will reach
          out within 2 business hours to confirm your gallery appointment.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="rounded-full gloss-surface px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#9A7428]"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl gloss-surface p-7 sm:p-9 space-y-5"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="name"
            className="text-xs font-semibold uppercase tracking-wider text-[#3F3E3A]"
          >
            Full Name
          </label>
          <input
            id="name"
            name="name"
            required
            placeholder="Aarav Mehta"
            className="w-full rounded-2xl border border-[#18181B]/12 bg-white/80 px-4 py-3 text-sm text-[#18181B] placeholder:text-[#9A9488] focus:border-[#C59B43] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="text-xs font-semibold uppercase tracking-wider text-[#3F3E3A]"
          >
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+91 98200 00000"
            className="w-full rounded-2xl border border-[#18181B]/12 bg-white/80 px-4 py-3 text-sm text-[#18181B] placeholder:text-[#9A9488] focus:border-[#C59B43] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="text-xs font-semibold uppercase tracking-wider text-[#3F3E3A]"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="studio@architects.in"
            className="w-full rounded-2xl border border-[#18181B]/12 bg-white/80 px-4 py-3 text-sm text-[#18181B] placeholder:text-[#9A9488] focus:border-[#C59B43] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="interest"
            className="text-xs font-semibold uppercase tracking-wider text-[#3F3E3A]"
          >
            Stone Interest
          </label>
          <select
            id="interest"
            name="interest"
            className="w-full rounded-2xl border border-[#18181B]/12 bg-white/80 px-4 py-3 text-sm text-[#18181B] focus:border-[#C59B43] focus:outline-none"
          >
            <option>Italian Marble (Calacatta / Statuario)</option>
            <option>Exotic Quartzite &amp; Verde Alpi</option>
            <option>Nero Marquina &amp; Dark Slabs</option>
            <option>Bookmatched Feature Wall Package</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="text-xs font-semibold uppercase tracking-wider text-[#3F3E3A]"
        >
          Project Details &amp; Approximate Sq. Ft.
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about your residence, hospitality project, or preferred visit date..."
          className="w-full rounded-2xl border border-[#18181B]/12 bg-white/80 px-4 py-3 text-sm text-[#18181B] placeholder:text-[#9A9488] focus:border-[#C59B43] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full gloss-btn-gold py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
      >
        <span>Request Private Consultation</span>
        <Send className="h-3.5 w-3.5" />
      </button>
    </form>
  );
}
