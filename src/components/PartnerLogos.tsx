type Logo = { name: string; node: React.ReactNode };

const baseTextClass = "select-none";

export const partnerLogos: Logo[] = [
  {
    name: "LogRhythm",
    node: (
      <div className="flex items-baseline gap-1.5">
        <div className="grid grid-cols-3 gap-[2px]">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="block h-1 w-1 rounded-full bg-current" />
          ))}
        </div>
        <span className={`${baseTextClass} text-xl font-semibold tracking-tight`} style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
          LogRhythm<span className="align-super text-[8px]">®</span>
        </span>
      </div>
    ),
  },
  {
    name: "Wazuh",
    node: (
      <span className={`${baseTextClass} text-2xl font-bold tracking-tight`} style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
        wazuh<span className="text-current">.</span>
      </span>
    ),
  },
  {
    name: "SentinelOne",
    node: (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M4 4h2v16H4zM8 6h2v12H8zM12 4h2v16h-2zM16 7h2v10h-2zM20 5h2v14h-2z" />
        </svg>
        <span className={`${baseTextClass} text-xl font-medium tracking-tight`} style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
          SentinelOne<span className="align-super text-[8px]">®</span>
        </span>
      </div>
    ),
  },
  {
    name: "CrowdStrike",
    node: (
      <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
        <svg viewBox="0 0 32 24" className="h-4 w-5 shrink-0 fill-current sm:h-5 sm:w-7" aria-hidden="true">
          <path d="M2 12 Q14 22 30 6 Q20 14 12 12 Q6 11 2 12 Z" />
        </svg>
        <span className={`${baseTextClass} min-w-0 truncate text-sm font-bold uppercase tracking-tight sm:text-base sm:tracking-wider md:text-lg lg:text-xl`} style={{ fontFamily: "'Arial Narrow', Arial, sans-serif" }}>
          CrowdStrike
        </span>
      </div>
    ),
  },
  {
    name: "Exabeam",
    node: (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 28 24" className="h-5 w-6 fill-current" aria-hidden="true">
          <path d="M2 20 L14 4 L26 20 Z M9 20 L19 20 L14 12 Z" />
        </svg>
        <span className={`${baseTextClass} text-xl font-medium tracking-tight`} style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
          exabeam<span className="align-super text-[8px]">®</span>
        </span>
      </div>
    ),
  },
  {
    name: "Oracle PartnerNetwork",
    node: (
      <div className="flex flex-col items-start leading-tight">
        <span className={`${baseTextClass} text-xl font-light tracking-[0.05em]`} style={{ fontFamily: "'Oracle Sans', 'Helvetica Neue', Arial, sans-serif", color: "#C74634" }}>
          ORACLE<span className="align-super text-[8px]">®</span>
        </span>
        <span className={`${baseTextClass} text-base font-normal tracking-[0.02em] text-current/80`} style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
          PartnerNetwork
        </span>
      </div>
    ),
  },
];