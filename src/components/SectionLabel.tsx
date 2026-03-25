type SectionLabelProps = {
  text: string;
  className?: string;
};

/** Small all-caps brass label with horizontal rules — use on cream sections */
export const SectionLabel = ({ text, className = "" }: SectionLabelProps) => (
  <div className={`section-label-gold ${className}`}>
    <span>{text}</span>
  </div>
);

/** For blue bands: white/cream text, decorative lines in cream */
export const SectionLabelOnBlue = ({ text, className = "" }: SectionLabelProps) => (
  <div className={`flex items-center justify-center gap-4 w-full max-w-2xl mx-auto mb-4 ${className}`}>
    <span className="flex-1 h-px max-w-[4rem] sm:max-w-[6rem] bg-band-blue-text-soft/60 shrink-0" />
    <span className="text-[0.65rem] sm:text-xs font-body font-semibold tracking-[0.35em] uppercase text-band-blue-text-soft whitespace-nowrap">
      {text}
    </span>
    <span className="flex-1 h-px max-w-[4rem] sm:max-w-[6rem] bg-band-blue-text-soft/60 shrink-0" />
  </div>
);
