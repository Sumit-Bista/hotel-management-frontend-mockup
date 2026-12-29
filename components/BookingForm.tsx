"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CameraIcon,
  DocumentIcon,
  IdentificationIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import type { Room } from "@/lib/rooms";

const services = [
  { name: "Janakpur Airport Pickup (JKR)", rate: 35, unit: "per trip", image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=320&q=80" },
  { name: "Simara Airport Transfer (SIF)", rate: 55, unit: "per trip", image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=320&q=80" },
  { name: "Gym access", rate: 10, unit: "per guest / night", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=320&q=80" },
  { name: "Spa appointment", rate: 55, unit: "per guest", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=320&q=80" },
  { name: "Garden Pool Cabana", rate: 40, unit: "per night", image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=320&q=80" },
  { name: "Private Meeting Room", rate: 90, unit: "per day", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=320&q=80" },
  { name: "Guided Farmyard Tour", rate: 0, unit: "By request", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=320&q=80" },
  { name: "Meet the Farm Animals", rate: 0, unit: "By request", image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=320&q=80" },
  { name: "Organic Garden Walk", rate: 0, unit: "By request", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=320&q=80" },
  { name: "Guided Nature Walk", rate: 0, unit: "By request", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=320&q=80" },
  { name: "Open-Air Yoga", rate: 0, unit: "By request", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=320&q=80" },
  { name: "Hands-On Farm Workshop", rate: 0, unit: "By request", image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=320&q=80" },
  { name: "Guided Village Visit", rate: 0, unit: "By request", image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=320&q=80" },
  { name: "Private Garden Event", rate: 0, unit: "By arrangement", image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=320&q=80" },
  { name: "Garden Wedding Enquiry", rate: 0, unit: "By arrangement", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=320&q=80" },
  { name: "Conference Enquiry", rate: 0, unit: "By arrangement", image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=320&q=80" },
];

type UploadFile = { name: string; size: number; type: string; preview: string };
type Traveler = {
  fullName: string;
  nationality: string;
  docType: "Citizenship" | "Driver's License" | "Passport";
  docNumber: string;
  idFile: UploadFile | null;
  headshot: UploadFile | null;
};

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
const money = (amount: number) => `$${amount.toLocaleString("en-US")}`;

function serviceAmount(service: (typeof services)[number], guests: number, nights: number) {
  if (service.unit === "per guest / night") return service.rate * guests * nights;
  if (service.unit === "per guest") return service.rate * guests;
  if (service.unit === "per night" || service.unit === "per day") return service.rate * nights;
  return service.rate;
}

function readVerifiedFile(
  file: File | undefined,
  allowPdf: boolean,
  onSuccess: (uploaded: UploadFile) => void,
  onError: (msg: string) => void
) {
  if (!file) return;
  const allowed = allowPdf ? ALLOWED_TYPES : ALLOWED_TYPES.filter((t) => t !== "application/pdf");
  if (!allowed.includes(file.type)) {
    onError(allowPdf ? "Use JPG, PNG, or PDF." : "Use JPG or PNG for headshots.");
    return;
  }
  if (file.size > MAX_BYTES) {
    onError("File must be 5MB or smaller.");
    return;
  }
  onError("");
  const reader = new FileReader();
  reader.onload = () =>
    onSuccess({
      name: file.name,
      size: file.size,
      type: file.type,
      preview: file.type === "application/pdf" ? "" : typeof reader.result === "string" ? reader.result : "",
    });
  reader.readAsDataURL(file);
}

function FileSlot({
  label,
  hint,
  allowPdf = true,
  required = false,
  file,
  onSelect,
  onClear,
}: {
  label: string;
  hint: string;
  allowPdf?: boolean;
  required?: boolean;
  file: UploadFile | null;
  onSelect: (uploaded: UploadFile) => void;
  onClear: () => void;
}) {
  const [error, setError] = useState("");
  return (
    <div className="space-y-1.5">
      <div className="flex flex-col rounded-xl border border-dashed border-[#1F2A1E]/25 bg-white p-5">
        <label className="relative flex min-h-[140px] cursor-pointer flex-col items-center justify-center gap-2 text-center">
          <input
            type="file"
            accept={allowPdf ? "image/jpeg,image/png,image/webp,application/pdf" : "image/jpeg,image/png,image/webp"}
            required={required && !file}
            onChange={(event) => {
              readVerifiedFile(
                event.target.files?.[0],
                allowPdf,
                (uploaded) => onSelect(uploaded),
                (msg) => setError(msg)
              );
              event.target.value = "";
            }}
            className="sr-only"
          />
          {file ? (
            <div className="w-full space-y-3 text-left">
              {file.preview ? (
                <img
                  src={file.preview}
                  alt={label}
                  className="aspect-[16/10] w-full rounded-lg object-cover border border-[#1F2A1E]/10"
                />
              ) : (
                <span className="flex h-36 w-full items-center justify-center rounded-lg border border-[#1F2A1E]/10 bg-[#F7F4EC] text-[#263B25]">
                  <DocumentIcon className="h-9 w-9" />
                </span>
              )}
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-[#5A6358]">{label}</p>
                <p className="truncate text-xs sm:text-sm font-medium text-[#1F2A1E]">{file.name}</p>
                <p className="text-[11px] text-[#263B25] underline mt-0.5">Replace file</p>
              </div>
            </div>
          ) : (
            <>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F7F4EC] text-[#263B25]">
                <CameraIcon className="h-5 w-5" />
              </span>
              <span className="text-sm font-medium text-[#1F2A1E]">Add photo</span>
              <span className="text-[11px] text-[#5A6358]">{hint}</span>
            </>
          )}
        </label>
        {file && (
          <button
            type="button"
            onClick={() => {
              setError("");
              onClear();
            }}
            className="mt-2 inline-flex items-center gap-1 self-end text-[11px] text-[#765A40] hover:underline"
          >
            <TrashIcon className="h-3.5 w-3.5" />
            <span>Remove</span>
          </button>
        )}
      </div>
      {error && <p className="text-[11px] text-red-700">{error}</p>}
    </div>
  );
}

export default function BookingForm({
  room,
  initialCheckIn,
  initialCheckOut,
}: {
  room: Room;
  initialCheckIn: string;
  initialCheckOut: string;
}) {
  const [stage, setStage] = useState<1 | 2 | 3>(1);
  const [bookingRef, setBookingRef] = useState("");
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guestCount, setGuestCount] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [bookingAs, setBookingAs] = useState<"individual" | "organization">("individual");
  const [contactMethod, setContactMethod] = useState<"WhatsApp" | "Email" | "Phone">("WhatsApp");
  const [guestName, setGuestName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [idType, setIdType] = useState<"citizenship" | "license" | "passport">("citizenship");
  const [idNumber, setIdNumber] = useState("");
  const [originCountry, setOriginCountry] = useState("");
  const [idPhotos, setIdPhotos] = useState<{ front: UploadFile | null; back: UploadFile | null }>({
    front: null,
    back: null,
  });
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [stageError, setStageError] = useState("");
  const [travelers, setTravelers] = useState<Traveler[]>([]);

  const docLabel =
    idType === "citizenship" ? "citizenship" : idType === "license" ? "driver's license" : "passport";
  const nights =
    checkIn && checkOut
      ? Math.max(
          1,
          Math.ceil(
            (new Date(`${checkOut}T12:00:00`).getTime() - new Date(`${checkIn}T12:00:00`).getTime()) /
              86400000
          )
        )
      : 1;
  const roomTotal = room.price * nights;
  const serviceTotal = services.reduce((total, service) => {
    if (!selectedServices.includes(service.name)) return total;
    return total + serviceAmount(service, guestCount, nights);
  }, 0);
  const grandTotal = roomTotal + serviceTotal;

  function saveToStorage(record: Record<string, unknown>) {
    try {
      const existing = JSON.parse(localStorage.getItem("greenhaven_bookings") || "[]");
      const filtered = existing.filter((item: { ref?: string }) => item.ref !== record.ref);
      localStorage.setItem("greenhaven_bookings", JSON.stringify([record, ...filtered]));
    } catch {}
  }

  function handleStageOneSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (checkIn && checkOut && checkOut <= checkIn) {
      setStageError("Check-out date must be after check-in date.");
      return;
    }
    if (!idPhotos.front || !idPhotos.back) {
      setStageError("Please upload both front and back verification files (max 5MB).");
      return;
    }
    setStageError("");
    const ref = bookingRef || `GH-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`;
    setBookingRef(ref);
    saveToStorage({
      ref,
      roomId: room.id,
      roomName: room.name,
      bookingAs,
      guestName,
      email,
      phone,
      contactMethod,
      checkIn,
      checkOut,
      guestCount,
      childrenCount,
      idType,
      idNumber,
      ...(idType === "passport" ? { originCountry } : {}),
      idFrontName: idPhotos.front.name,
      idBackName: idPhotos.back.name,
      selectedServices,
      estimatedTotal: grandTotal,
      stage: "request_submitted",
    });

    if (travelers.length === 0) {
      setTravelers([
        {
          fullName: guestName,
          nationality: idType === "passport" && originCountry ? originCountry : "Nepal",
          docType:
            idType === "citizenship"
              ? "Citizenship"
              : idType === "license"
              ? "Driver's License"
              : "Passport",
          docNumber: idNumber,
          idFile: idPhotos.front,
          headshot: null,
        },
      ]);
    }
    setStage(2);
  }

  function handleStageTwoSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveToStorage({
      ref: bookingRef,
      roomId: room.id,
      roomName: room.name,
      bookingAs,
      guestName,
      email,
      phone,
      contactMethod,
      checkIn,
      checkOut,
      guestCount,
      childrenCount,
      selectedServices,
      estimatedTotal: grandTotal,
      travelers: travelers.map((t) => ({
        fullName: t.fullName,
        nationality: t.nationality,
        docType: t.docType,
        docNumber: t.docNumber,
        idFileName: t.idFile?.name || "",
        headshotName: t.headshot?.name || "",
      })),
      stage: "kyc_completed",
    });
    setStage(3);
  }

  const stepHeader = (
    <div className="mb-5 grid grid-cols-2 gap-2 border-b border-[#1F2A1E]/10 pb-4 text-xs">
      {[
        { num: "01", label: "Stay Request", active: stage === 1, done: stage > 1 },
        { num: "02", label: "Pre-Arrival KYC", active: stage === 2, done: stage === 3 },
      ].map((step) => (
        <div
          key={step.num}
          className={`rounded-xl border px-3 py-2 ${
            step.active
              ? "border-[#263B25] bg-[#263B25] text-white"
              : step.done
              ? "border-[#263B25]/30 bg-[#E6EEE3] text-[#263B25]"
              : "border-[#1F2A1E]/10 bg-white text-[#5A6358]"
          }`}
        >
          <span className="font-medium tabular-nums">{step.num}</span> · {step.label}
        </div>
      ))}
    </div>
  );

  if (stage === 3) {
    return (
      <div className="rounded-2xl border border-[#1F2A1E]/10 bg-[#FBF9F4] p-6 sm:p-8">
        {stepHeader}
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A6358]">PRE-ARRIVAL CHECK-IN SAVED</p>
        <h2 className="mt-2 font-serif text-3xl text-[#1F2A1E]">We are ready to welcome you.</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#5A6358]">
          Reference <strong className="font-medium text-[#1F2A1E] tabular-nums">{bookingRef}</strong> for{" "}
          <strong className="font-medium text-[#1F2A1E]">{room.name}</strong> ({travelers.length} registered traveler
          {travelers.length === 1 ? "" : "s"}). Our host Suman Adhikari will reach out via{" "}
          <strong className="font-medium text-[#1F2A1E]">{contactMethod}</strong> with final confirmation.
        </p>
        <div className="mt-5 rounded-xl border border-[#1F2A1E]/10 bg-white p-4 text-xs text-[#5A6358] space-y-1.5 tabular-nums">
          <p><strong className="text-[#1F2A1E]">Stay:</strong> {checkIn} to {checkOut} ({nights} night{nights === 1 ? "" : "s"})</p>
          <p><strong className="text-[#1F2A1E]">Guests:</strong> {guestCount} total{childrenCount ? ` (${childrenCount} child${childrenCount === 1 ? "" : "ren"})` : ""}</p>
          <p><strong className="text-[#1F2A1E]">Estimated total:</strong> {money(grandTotal)}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/rooms" className="rounded-full bg-[#263B25] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E301D]">
            Explore more rooms
          </Link>
          <button type="button" onClick={() => setStage(2)} className="text-sm text-[#263B25] underline">
            Edit traveler documents
          </button>
        </div>
      </div>
    );
  }

  if (stage === 2) {
    return (
      <form
        onSubmit={handleStageTwoSubmit}
        className="space-y-5 rounded-2xl border border-[#1F2A1E]/10 bg-[#FBF9F4] p-5 sm:p-6"
      >
        {stepHeader}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A6358] tabular-nums">
              STAGE 2 · REF {bookingRef}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[#1F2A1E]">
              Pre-Arrival Confirmation &amp; Traveler KYC
            </h2>
            <p className="mt-1 text-xs text-[#5A6358]">
              Register guests for fast Nepal FNMIS &amp; resort check-in. JPG, PNG, or PDF up to 5MB.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setStage(1)}
            className="text-xs text-[#263B25] underline shrink-0"
          >
            ← Edit Stage 1
          </button>
        </div>

        <div className="space-y-4">
          {travelers.map((traveler, index) => (
            <div key={index} className="rounded-xl border border-[#1F2A1E]/10 bg-white p-4 space-y-3.5">
              <div className="flex items-center justify-between gap-3 border-b border-[#1F2A1E]/10 pb-2.5">
                <h3 className="font-serif text-base font-medium text-[#1F2A1E] tabular-nums">
                  Traveler {String(index + 1).padStart(2, "0")}{" "}
                  {index === 0 && <span className="text-xs font-sans text-[#5A6358]">(Primary Guest)</span>}
                </h3>
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => setTravelers((prev) => prev.filter((_, idx) => idx !== index))}
                    className="inline-flex items-center gap-1 text-xs text-[#765A40] hover:underline"
                  >
                    <TrashIcon className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="text-xs font-medium text-[#5A6358]">
                  Full name (as on ID)
                  <input
                    required
                    value={traveler.fullName}
                    onChange={(event) =>
                      setTravelers((prev) =>
                        prev.map((item, idx) => (idx === index ? { ...item, fullName: event.target.value } : item))
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-[#1F2A1E]/15 bg-[#FBF9F4] px-3 py-2.5 text-sm text-[#1F2A1E]"
                    placeholder="Full legal name"
                  />
                </label>
                <label className="text-xs font-medium text-[#5A6358]">
                  {traveler.docType === "Passport" ? "Country visited from" : "Nationality"}
                  <input
                    required
                    value={traveler.nationality}
                    onChange={(event) =>
                      setTravelers((prev) =>
                        prev.map((item, idx) => (idx === index ? { ...item, nationality: event.target.value } : item))
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-[#1F2A1E]/15 bg-[#FBF9F4] px-3 py-2.5 text-sm text-[#1F2A1E]"
                    placeholder={traveler.docType === "Passport" ? "e.g. India, UK, USA" : "e.g. Nepal"}
                  />
                </label>
                <label className="text-xs font-medium text-[#5A6358]">
                  ID Document Type
                  <select
                    value={traveler.docType}
                    onChange={(event) =>
                      setTravelers((prev) =>
                        prev.map((item, idx) =>
                          idx === index ? { ...item, docType: event.target.value as Traveler["docType"] } : item
                        )
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-[#1F2A1E]/15 bg-[#FBF9F4] px-3 py-2.5 text-sm text-[#1F2A1E]"
                  >
                    <option value="Citizenship">Citizenship</option>
                    <option value="Driver's License">Driver&apos;s License</option>
                    <option value="Passport">Passport</option>
                  </select>
                </label>
                <label className="text-xs font-medium text-[#5A6358]">
                  Document Number
                  <input
                    required
                    value={traveler.docNumber}
                    onChange={(event) =>
                      setTravelers((prev) =>
                        prev.map((item, idx) => (idx === index ? { ...item, docNumber: event.target.value } : item))
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-[#1F2A1E]/15 bg-[#FBF9F4] px-3 py-2.5 text-sm text-[#1F2A1E] tabular-nums"
                    placeholder="ID / Passport number"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FileSlot
                  label={`${traveler.docType} Copy`}
                  hint="ID / Passport (JPG, PNG, PDF · max 5MB)"
                  allowPdf
                  required
                  file={traveler.idFile}
                  onSelect={(uploaded) =>
                    setTravelers((prev) =>
                      prev.map((item, idx) => (idx === index ? { ...item, idFile: uploaded } : item))
                    )
                  }
                  onClear={() =>
                    setTravelers((prev) =>
                      prev.map((item, idx) => (idx === index ? { ...item, idFile: null } : item))
                    )
                  }
                />
                <FileSlot
                  label="Guest Headshot"
                  hint="Clear face photo (JPG, PNG · max 5MB)"
                  allowPdf={false}
                  file={traveler.headshot}
                  onSelect={(uploaded) =>
                    setTravelers((prev) =>
                      prev.map((item, idx) => (idx === index ? { ...item, headshot: uploaded } : item))
                    )
                  }
                  onClear={() =>
                    setTravelers((prev) =>
                      prev.map((item, idx) => (idx === index ? { ...item, headshot: null } : item))
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>

        {travelers.length < guestCount && (
          <button
            type="button"
            onClick={() =>
              setTravelers((prev) => [
                ...prev,
                {
                  fullName: "",
                  nationality: "Nepal",
                  docType: "Citizenship",
                  docNumber: "",
                  idFile: null,
                  headshot: null,
                },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1F2A1E]/20 bg-white px-4 py-2 text-xs font-medium text-[#1F2A1E] hover:border-[#263B25]"
          >
            <PlusIcon className="h-3.5 w-3.5" />
            <span>Add traveler ({travelers.length}/{guestCount})</span>
          </button>
        )}

        <div className="flex flex-wrap items-center gap-4 border-t border-[#1F2A1E]/10 pt-4">
          <button
            type="submit"
            className="w-full sm:w-auto rounded-full bg-[#263B25] px-6 py-3 text-sm font-medium text-white hover:bg-[#1E301D]"
          >
            Confirm Pre-Arrival Check-In
          </button>
          <button
            type="button"
            onClick={() => setStage(3)}
            className="text-xs text-[#5A6358] underline"
          >
            Skip KYC for now (complete at reception)
          </button>
        </div>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleStageOneSubmit}
      className="space-y-4 rounded-2xl border border-[#1F2A1E]/10 bg-[#FBF9F4] p-5 sm:p-6"
    >
      {stepHeader}
      <h2 className="font-serif text-2xl font-medium">Tell us about your stay</h2>

      <fieldset className="space-y-2">
        <legend className="text-xs font-medium text-[#5A6358]">Booking as</legend>
        <div className="grid grid-cols-2 gap-2.5">
          {([
            { value: "individual", label: "Individual" },
            { value: "organization", label: "Organization" },
          ] as const).map((option) => (
            <label
              key={option.value}
              className={`flex cursor-pointer items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-sm ${
                bookingAs === option.value
                  ? "border-[#263B25] font-medium text-[#1F2A1E]"
                  : "border-[#1F2A1E]/15 text-[#5A6358]"
              }`}
            >
              <span>{option.label}</span>
              <input
                type="radio"
                name="bookingAs"
                value={option.value}
                checked={bookingAs === option.value}
                onChange={() => setBookingAs(option.value)}
                className="accent-[#263B25]"
              />
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="text-xs font-medium text-[#5A6358]">
          Check-in
          <input
            name="checkIn"
            type="date"
            required
            value={checkIn}
            onChange={(event) => setCheckIn(event.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-3 text-sm text-[#1F2A1E] tabular-nums"
          />
        </label>
        <label className="text-xs font-medium text-[#5A6358]">
          Check-out
          <input
            name="checkOut"
            type="date"
            required
            min={checkIn || undefined}
            value={checkOut}
            onChange={(event) => setCheckOut(event.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-3 text-sm text-[#1F2A1E] tabular-nums"
          />
        </label>
        <label className="text-xs font-medium text-[#5A6358]">
          {bookingAs === "organization" ? "Organization name" : "Individual name"}
          <input
            name="name"
            value={guestName}
            onChange={(event) => setGuestName(event.target.value)}
            autoComplete={bookingAs === "organization" ? "organization" : "name"}
            required
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-3 text-sm text-[#1F2A1E]"
            placeholder={bookingAs === "organization" ? "Organization or company name" : "Your full name"}
          />
        </label>
        <label className="text-xs font-medium text-[#5A6358]">
          Email address
          <input
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-3 text-sm text-[#1F2A1E]"
            placeholder="you@example.com"
          />
        </label>
        <label className="text-xs font-medium text-[#5A6358]">
          Phone / WhatsApp number
          <input
            name="phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            autoComplete="tel"
            required
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-3 text-sm text-[#1F2A1E] tabular-nums"
            placeholder="+977 ..."
          />
        </label>
        <label className="text-xs font-medium text-[#5A6358]">
          Preferred contact method
          <select
            name="contactMethod"
            value={contactMethod}
            onChange={(event) => setContactMethod(event.target.value as "WhatsApp" | "Email" | "Phone")}
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-3 text-sm text-[#1F2A1E]"
          >
            <option value="WhatsApp">WhatsApp</option>
            <option value="Email">Email</option>
            <option value="Phone">Phone call</option>
          </select>
        </label>
        <label className="text-xs font-medium text-[#5A6358]">
          Number of guests
          <select
            name="guests"
            value={guestCount}
            onChange={(event) => {
              const next = Number(event.target.value);
              setGuestCount(next);
              if (childrenCount >= next) setChildrenCount(Math.max(0, next - 1));
            }}
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-3 text-sm text-[#1F2A1E] tabular-nums"
          >
            {Array.from({ length: room.guests }, (_, index) => (
              <option key={index + 1} value={index + 1}>
                {index + 1} guest{index ? "s" : ""}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-[#5A6358]">
          Children (under 12)
          <select
            name="children"
            value={childrenCount}
            onChange={(event) => setChildrenCount(Number(event.target.value))}
            className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-3 text-sm text-[#1F2A1E] tabular-nums"
          >
            {Array.from({ length: Math.max(1, guestCount) }, (_, index) => (
              <option key={index} value={index}>
                {index} {index === 1 ? "child" : "children"}
              </option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className="space-y-3 border-t border-[#1F2A1E]/10 pt-4">
        <legend className="font-serif text-xl font-medium text-[#1F2A1E]">Identity &amp; photo verification</legend>
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-[#5A6358]">Document type</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {([
              { value: "citizenship", label: "Citizenship" },
              { value: "license", label: "Driver's License" },
              { value: "passport", label: "Passport" },
            ] as const).map((doc) => (
              <label
                key={doc.value}
                className={`flex cursor-pointer items-center justify-between rounded-xl border bg-white px-3 py-2.5 text-xs sm:text-sm ${
                  idType === doc.value
                    ? "border-[#263B25] font-medium text-[#1F2A1E]"
                    : "border-[#1F2A1E]/15 text-[#5A6358]"
                }`}
              >
                <span>{doc.label}</span>
                <input
                  type="radio"
                  name="idType"
                  value={doc.value}
                  checked={idType === doc.value}
                  onChange={() => setIdType(doc.value)}
                  className="accent-[#263B25]"
                />
              </label>
            ))}
          </div>
        </div>

        <div className={`grid grid-cols-1 gap-3 ${idType === "passport" ? "sm:grid-cols-2" : ""}`}>
          <label className="text-xs font-medium text-[#5A6358]">
            {idType === "citizenship"
              ? "Citizenship number"
              : idType === "license"
              ? "Driver's license number"
              : "Passport number"}
            <div className="relative mt-1.5">
              <IdentificationIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6358]" />
              <input
                name="idNumber"
                required
                value={idNumber}
                onChange={(event) => setIdNumber(event.target.value)}
                className="w-full rounded-xl border border-[#1F2A1E]/15 bg-white py-3 pl-9 pr-3 text-sm text-[#1F2A1E] tabular-nums"
                placeholder={
                  idType === "citizenship"
                    ? "e.g. 12-01-75-01234"
                    : idType === "license"
                    ? "e.g. 04-06-00123456"
                    : "e.g. PA1234567"
                }
              />
            </div>
          </label>

          {idType === "passport" && (
            <label className="text-xs font-medium text-[#5A6358]">
              Country visited from
              <input
                name="originCountry"
                required
                value={originCountry}
                onChange={(event) => setOriginCountry(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-3 text-sm text-[#1F2A1E]"
                placeholder="e.g. India, United Kingdom, USA"
              />
            </label>
          )}
        </div>

        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-[#5A6358]">
            Photo verification (
            {idType === "citizenship"
              ? "Citizenship"
              : idType === "license"
              ? "Driver's license"
              : "Passport"}{" "}
            front &amp; back · JPG/PNG/PDF, max 5MB)
          </span>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(["front", "back"] as const).map((side) => {
              const sideTitle = side === "front" ? `Front of ${docLabel}` : `Back of ${docLabel}`;
              return (
                <FileSlot
                  key={side}
                  label={sideTitle}
                  hint={sideTitle}
                  allowPdf
                  required
                  file={idPhotos[side]}
                  onSelect={(uploaded) => setIdPhotos((prev) => ({ ...prev, [side]: uploaded }))}
                  onClear={() => setIdPhotos((prev) => ({ ...prev, [side]: null }))}
                />
              );
            })}
          </div>
        </div>
      </fieldset>

      <label className="block text-xs font-medium text-[#5A6358]">
        Anything we should know? <span className="font-normal">(optional)</span>
        <textarea
          name="notes"
          rows={3}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          className="mt-1.5 w-full resize-y rounded-xl border border-[#1F2A1E]/15 bg-white px-3 py-3 text-sm text-[#1F2A1E]"
          placeholder="Arrival time, dietary notes, or questions"
        />
      </label>

      <fieldset className="border-t border-[#1F2A1E]/10 pt-4">
        <legend className="font-serif text-xl font-medium text-[#1F2A1E]">Add transfers &amp; experiences</legend>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {services.map((service) => {
            const checked = selectedServices.includes(service.name);
            return (
              <label
                key={service.name}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border bg-white p-2.5 transition ${
                  checked ? "border-[#263B25]" : "border-[#1F2A1E]/10 hover:border-[#263B25]/40"
                }`}
              >
                <img src={service.image} alt="" className="h-14 w-16 shrink-0 rounded-lg object-cover" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-[#1F2A1E]">{service.name}</span>
                  <span className="mt-0.5 block text-[11px] text-[#5A6358] tabular-nums">
                    {service.rate ? `${money(service.rate)} · ${service.unit}` : service.unit}
                  </span>
                </span>
                <input
                  type="checkbox"
                  name="extraServices"
                  value={service.name}
                  checked={checked}
                  onChange={(event) =>
                    setSelectedServices((current) =>
                      event.target.checked
                        ? [...current, service.name]
                        : current.filter((name) => name !== service.name)
                    )
                  }
                  className="mr-1 h-4 w-4 shrink-0 accent-[#263B25]"
                />
              </label>
            );
          })}
        </div>
      </fieldset>

      <section aria-live="polite" className="rounded-2xl border border-[#1F2A1E]/10 bg-[#F7F4EC] p-4">
        <h3 className="font-serif text-xl font-medium">Price estimate</h3>
        <p className="mt-1 text-[11px] text-[#5A6358]">
          Includes daily farm breakfast, morning garden walk, Wi-Fi &amp; local taxes.
        </p>
        <div className="mt-3 space-y-2 text-sm text-[#5A6358] tabular-nums">
          <div className="flex justify-between gap-4">
            <span>
              Room · {nights} night{nights === 1 ? "" : "s"} × {money(room.price)}
            </span>
            <span className="shrink-0">{money(roomTotal)}</span>
          </div>
          {selectedServices.map((name) => {
            const service = services.find((item) => item.name === name)!;
            const amount = serviceAmount(service, guestCount, nights);
            return (
              <div key={name} className="flex justify-between gap-4">
                <span className="min-w-0">{name}</span>
                <span className="shrink-0">{service.rate ? money(amount) : service.unit}</span>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[#1F2A1E]/15 pt-4 text-[#1F2A1E]">
          <span className="font-medium">Estimated total</span>
          <span className="font-serif text-2xl font-semibold tabular-nums">{money(grandTotal)}</span>
        </div>
      </section>

      {stageError && <p className="text-xs font-medium text-red-700">{stageError}</p>}

      <button
        type="submit"
        className="w-full rounded-full bg-[#263B25] px-6 py-3 text-sm font-medium text-white hover:bg-[#1E301D] sm:w-auto"
      >
        Continue to Pre-Arrival Check-In
      </button>
    </form>
  );
}
