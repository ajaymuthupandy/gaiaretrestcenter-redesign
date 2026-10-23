"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "@/components/ui/Button";
import { site } from "@/content/site";

/** No backend: composes an email to the retreat team in the visitor's mail app. */
export default function EnquiryForm({ options, dark, subject = "Retreat enquiry" }: { options: string[]; dark?: boolean; subject?: string }) {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Phone: ${f.get("phone") || "-"}`,
      `Interested in: ${f.get("interest")}`,
      `Preferred dates: ${f.get("dates") || "-"}`,
      "",
      String(f.get("message") || ""),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${subject} — ${f.get("interest")}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = `peer w-full border-b bg-transparent pb-3 pt-6 text-lg outline-none transition-colors ${
    dark
      ? "border-cream/50 text-cream focus:border-gold user-invalid:border-[#e2876a]"
      : "border-ink/20 text-ink focus:border-bronze user-invalid:border-[#a8442b]"
  }`;
  const label = `pointer-events-none absolute left-0 top-6 origin-left text-lg transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs ${
    dark ? "text-cream/75" : "text-ink/65"
  }`;

  return (
    <form onSubmit={onSubmit} className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {[
        { n: "name", l: "Your name", t: "text", r: true },
        { n: "email", l: "Email", t: "email", r: true },
        { n: "phone", l: "Phone / WhatsApp", t: "tel" },
        { n: "dates", l: "Preferred dates", t: "text" },
      ].map((x) => (
        <div key={x.n} className="relative">
          <input id={`f-${x.n}`} name={x.n} type={x.t} required={x.r} placeholder=" " className={field} />
          <label htmlFor={`f-${x.n}`} className={label}>
            {x.l}
            {x.r && <span aria-hidden> *</span>}
          </label>
        </div>
      ))}
      <div className="relative sm:col-span-2">
        <label htmlFor="f-interest" className={`caps mb-1 block pt-4 ${dark ? "text-cream/75" : "text-ink/65"}`}>
          I&apos;m interested in<span aria-hidden> *</span>
        </label>
        <select
          id="f-interest"
          name="interest"
          required
          defaultValue=""
          className={`${field} cursor-pointer appearance-none rounded-none !pt-2 pr-8 [&>option]:text-ink ${dark ? "invalid:text-cream/75" : "invalid:text-ink/65"}`}
        >
          <option value="" disabled>
            Choose one…
          </option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 12 8"
          className={`pointer-events-none absolute bottom-5 right-1 h-2 w-3 ${dark ? "text-cream/60" : "text-ink/60"}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M1 1.5 6 6.5l5-5" />
        </svg>
      </div>
      <div className="relative sm:col-span-2">
        <textarea id="f-message" name="message" rows={3} placeholder=" " className={`${field} resize-none`} />
        <label htmlFor="f-message" className={label}>
          Message
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-5 pt-4 sm:col-span-2">
        <button
          type="submit"
          className={`caps group inline-flex items-center gap-3 rounded-full px-7 py-3.5 !text-[0.72rem] transition-colors ${
            dark ? "bg-gold text-ink hover:bg-gold-warm" : "bg-ink text-cream hover:bg-bronze"
          }`}
        >
          Send enquiry <Arrow className="transition-transform group-hover:translate-x-1" />
        </button>
        {sent && <p className={dark ? "text-cream/70" : "text-ink/70"}>Your email app should open — or write to {site.email}.</p>}
      </div>
    </form>
  );
}
