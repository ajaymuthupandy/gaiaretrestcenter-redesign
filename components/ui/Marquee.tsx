import type { ReactNode } from "react";

/** Seamless CSS marquee: renders children twice and slides the track by 50%. */
export default function Marquee({
  children,
  reverse,
  speed = 60,
  className = "",
}: {
  children: ReactNode;
  reverse?: boolean;
  speed?: number;
  className?: string;
}) {
  return (
    <div className={`marquee-pause flex overflow-hidden ${className}`}>
      <div
        className={`flex w-max shrink-0 ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}
        style={{ ["--marquee-speed" as string]: `${speed}s` }}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
