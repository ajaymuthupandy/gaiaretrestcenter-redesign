"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { detoxPackages, fmtIdr, fmtUsd, tierLabel, type Tier } from "@/content/retreats";
import type { Img } from "@/content/img";

const tiers: Tier[] = ["standard", "deluxe", "superior"];

function Toggle<T extends string>({ value, options, onChange, label }: { value: T; options: { v: T; l: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full border border-cream/20 p-1">
      {options.map((o) => (
        <button
          key={o.v}
          role="radio"
          aria-checked={value === o.v}
          onClick={() => onChange(o.v)}
          className={`caps relative rounded-full px-4 py-3.5 transition-colors ${value === o.v ? "text-ink" : "text-cream/70 hover:text-cream"}`}
        >
          {value === o.v && <motion.span layoutId={`pill-${label}`} className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
          <span className="relative">{o.l}</span>
        </button>
      ))}
    </div>
  );
}

export default function PackageExplorer({ images }: { images: Record<number, Img> }) {
  const [idx, setIdx] = useState(2);
  const [room, setRoom] = useState<"private" | "shared">("private");
  const [cur, setCur] = useState<"usd" | "idr">("usd");
  const p = detoxPackages[idx];

  return (
    <section className="bg-ink text-cream" aria-label="Packages and prices">
      <div className="mx-auto flex max-w-[1800px] flex-wrap items-end justify-between gap-6 px-4 pb-8 pt-16 md:px-10 md:pt-24">
        <h2 className="display text-[clamp(2.6rem,5.4vw,5.8rem)]">
          Choose your <span className="text-gold">days</span>
        </h2>
        <div className="flex gap-1 rounded-full border border-cream/20 p-1" role="tablist" aria-label="Retreat length">
          {detoxPackages.map((d, i) => (
            <button
              key={d.days}
              role="tab"
              aria-selected={i === idx}
              onClick={() => setIdx(i)}
              className={`relative flex size-16 flex-col items-center justify-center rounded-full transition-colors md:size-20 ${i === idx ? "text-ink" : "text-cream/70 hover:text-cream"}`}
            >
              {i === idx && <motion.span layoutId="days-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", bounce: 0.15, duration: 0.55 }} />}
              <span className="display relative text-2xl md:text-3xl">{d.days}</span>
              <span className="caps relative !text-[0.55rem]">days</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid border-t border-cream/10 lg:grid-cols-12">
        <div className="relative min-h-[52svh] overflow-hidden lg:col-span-5">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={p.days}
              className="absolute inset-0"
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            >
              <Image src={images[p.days].src} alt={images[p.days].alt} fill sizes="(min-width:1024px) 42vw, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 grid grid-cols-4 bg-ink/80 backdrop-blur-md">
            {[
              { v: p.yoga, l: "Yoga" },
              { v: p.colonics, l: "Colonics" },
              { v: p.compress, l: "Kidney packs" },
              { v: p.sauna === "2× daily" ? "2×" : "∞", l: "Sauna daily" },
            ].map((s) => (
              <div key={s.l} className="border-r border-cream/10 px-3 py-4 last:border-0 md:px-5">
                <motion.p key={`${p.days}-${s.l}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="display text-3xl text-gold md:text-4xl">
                  {s.v}
                </motion.p>
                <p className="caps !text-[0.58rem] text-cream/60">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-10 px-4 py-10 md:px-10 lg:col-span-7 lg:py-14">
          <div className="lg:min-h-[9.5rem]">
            <AnimatePresence mode="wait">
              <motion.ul
                key={p.days}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="flex flex-wrap gap-2"
              >
                {p.treatments.map((t) => (
                  <li key={t} className="rounded-full border border-cream/20 px-4 py-2 text-sm text-cream/85">
                    {t}
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>

          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <Toggle label="room" value={room} onChange={setRoom} options={[{ v: "private", l: "Single occupancy" }, { v: "shared", l: "Shared room" }]} />
              <Toggle label="currency" value={cur} onChange={setCur} options={[{ v: "usd", l: "USD" }, { v: "idr", l: "IDR" }]} />
            </div>
            <div className="grid gap-px overflow-hidden bg-cream/10 sm:grid-cols-3">
              {tiers.map((t) => {
                const price = room === "private" ? p.private[t] : p.shared[t];
                const pp = room === "shared" ? p.shared[t].ppUsd : null;
                // Shared per-person in IDR keeps the same ratio as USD (half the room price).
                const ppLabel = pp ? (cur === "usd" ? fmtUsd(pp) : fmtIdr(Math.round((price.idr * pp) / price.usd))) : null;
                return (
                  <div key={t} className="@container bg-ink-2 p-5 md:p-6">
                    <p className="caps text-cream/60 lg:min-h-[2lh] xl:min-h-0">{tierLabel[t]}</p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={`${p.days}${room}${cur}${t}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35 }}
                        className={`display mt-3 whitespace-nowrap text-cream leading-[1.5rem] md:leading-[1.7rem] ${cur === "usd" ? "text-2xl md:text-[min(1.7rem,17cqi)]" : "text-xl md:text-[min(1.35rem,14cqi)]"}`}
                      >
                        {cur === "usd" ? (
                          fmtUsd(price.usd)
                        ) : (
                          <>
                            <span className="text-[0.6em] leading-none text-cream/60">IDR </span>
                            {price.idr.toLocaleString("en-US")}
                          </>
                        )}
                      </motion.p>
                    </AnimatePresence>
                    <p className="mt-1 text-sm text-gold lg:min-h-[2lh] xl:min-h-0">{ppLabel ? `${ppLabel} per person` : "Per room"}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-cream/55">+16% tax &amp; service · rates may vary with the exchange rate</p>
              <Button href={p.book}>Book {p.days} days</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
