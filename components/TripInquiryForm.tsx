"use client";

import { useState } from "react";
import Link from "next/link";

const focuses = [
  "Family Farmyard Escape",
  "Wellness & Slow Living",
  "Corporate Offsite / Retreat",
  "Garden Wedding or Celebration",
];

const addOns = [
  "Janakpur Airport Pickup",
  "Simara Airport Transfer",
  "Guided Farm & Village Tour",
  "Private Evening BBQ",
];

const contactMethods = ["WhatsApp", "Email", "Phone"] as const;

export default function TripInquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [focus, setFocus] = useState(focuses[0]);
  const [contactMethod, setContactMethod] = useState<(typeof contactMethods)[number]>("WhatsApp");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [name, setName] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      id: `INQ-${Date.now().toString().slice(-6)}`,
      focus,
      contactMethod,
      addOns: selectedAddOns,
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      season: String(formData.get("season") || ""),
      nights: String(formData.get("nights") || ""),
      notes: String(formData.get("notes") || ""),
      createdAt: new Date().toISOString(),
    };
    try {
      const existing = JSON.parse(localStorage.getItem("greenhaven_inquiries") || "[]");
      localStorage.setItem("greenhaven_inquiries", JSON.stringify([payload, ...existing]));
    } catch {}
    setName(payload.name);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#1F2A1E]/10 bg-[#FBF9F4] p-7 sm:p-8 space-y-4">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A6358]">JOURNEY INQUIRY RECEIVED</p>
        <h2 className="font-serif text-3xl font-medium text-[#1F2A1E]">
          Thank you{name ? `, ${name}` : ""}.
        </h2>
        <p className="text-sm text-[#5A6358] leading-relaxed">
          Our host Suman Adhikari has received your <strong className="font-medium text-[#1F2A1E]">{focus}</strong> inquiry and will reach out via{" "}
          <strong className="font-medium text-[#1F2A1E]">{contactMethod}</strong> with tailored room availability and an itinerary outline.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/rooms"
            className="inline-flex items-center rounded-full bg-[#263B25] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E301D]"
          >
            Browse Rooms
          </Link>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-sm text-[#263B25] underline"
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-[#1F2A1E]/10 bg-[#FBF9F4] p-5 sm:p-7"
    >
      <div>
        <h2 className="font-serif text-2xl font-medium text-[#1F2A1E]">Plan your stay with us</h2>
        <p className="mt-1 text-xs text-[#5A6358]">
          Not ready to pick a specific room? Share your dates and interests for a custom proposal.
        </p>
      </div>

      <fieldset className="space-y-2">
        <legend className="text-xs font-medium text-[#5A6358]">What brings you to Green Haven?</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {focuses.map((item) => (
            <label
              key={item}
              className={`flex cursor-pointer items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-xs sm:text-sm ${
                focus === item
                  ? "border-[#263B25] font-medium text-[#1F2A1E]"
                  : "border-[#1F2A1E]/15 text-[#5A6358]"
              }`}
            >
              <span>{item}</span>
              <input
                type="radio"
                name="focus"
                value={item}
                checked={focus === item}
                onChange={() => setFocus(item)}
                className="accent-[#263B25]"
              />
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <label className="text-xs font-medium text-[#5A6358]">
          Your name or organization
          <input
            name="name"
            required
            placeholder="Full name or group name"
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-2.5 text-sm text-[#1F2A1E]"
          />
        </label>
        <label className="text-xs font-medium text-[#5A6358]">
          Email address
          <input
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-2.5 text-sm text-[#1F2A1E]"
          />
        </label>
        <label className="text-xs font-medium text-[#5A6358]">
          Phone / WhatsApp
          <input
            name="phone"
            type="tel"
            required
            placeholder="+977 ..."
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-2.5 text-sm text-[#1F2A1E]"
          />
        </label>
        <label className="text-xs font-medium text-[#5A6358]">
          Preferred contact method
          <select
            value={contactMethod}
            onChange={(event) => setContactMethod(event.target.value as (typeof contactMethods)[number])}
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-2.5 text-sm text-[#1F2A1E]"
          >
            {contactMethods.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-[#5A6358]">
          Preferred month / season
          <input
            name="season"
            placeholder="e.g. Late November or Winter"
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-2.5 text-sm text-[#1F2A1E]"
          />
        </label>
        <label className="text-xs font-medium text-[#5A6358]">
          Estimated nights
          <select
            name="nights"
            defaultValue="3 nights"
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-2.5 text-sm text-[#1F2A1E]"
          >
            <option>1–2 nights</option>
            <option>3 nights</option>
            <option>4–6 nights</option>
            <option>7+ nights</option>
          </select>
        </label>
      </div>

      <fieldset className="space-y-2 border-t border-[#1F2A1E]/10 pt-4">
        <legend className="text-xs font-medium text-[#5A6358]">Include optional arrangements</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {addOns.map((item) => {
            const checked = selectedAddOns.includes(item);
            return (
              <label
                key={item}
                className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#1F2A1E]/12 bg-white px-3 py-2.5 text-xs sm:text-sm text-[#1F2A1E]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(event) =>
                    setSelectedAddOns((prev) =>
                      event.target.checked ? [...prev, item] : prev.filter((x) => x !== item)
                    )
                  }
                  className="accent-[#263B25]"
                />
                <span>{item}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <label className="block text-xs font-medium text-[#5A6358]">
        Notes or questions <span className="font-normal">(optional)</span>
        <textarea
          name="notes"
          rows={3}
          placeholder="Group size, dietary preferences, or special celebrations..."
          className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-2.5 text-sm text-[#1F2A1E]"
        />
      </label>

      <button
        type="submit"
        className="w-full sm:w-auto rounded-full bg-[#263B25] px-6 py-3 text-sm font-medium text-white hover:bg-[#1E301D]"
      >
        Send Journey Inquiry
      </button>
    </form>
  );
}
