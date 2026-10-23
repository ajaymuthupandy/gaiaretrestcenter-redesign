/** Flower-of-life mark, tinted with currentColor. Aspect 498:573. */
export function Mark({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`mask-mark inline-block aspect-[498/573] ${className}`} />;
}

/** "GAIA RETREAT CENTER" wordmark, tinted with currentColor. Aspect 1987:128. */
export function Wordmark({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`mask-wordmark inline-block aspect-[1987/128] ${className}`} />;
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Mark className="h-8 md:h-10" />
      <Wordmark className="h-[0.62rem] sm:h-[0.8rem] md:h-[0.95rem]" />
      <span className="sr-only">Gaia Retreat Center</span>
    </span>
  );
}
