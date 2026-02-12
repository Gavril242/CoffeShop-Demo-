const LeafSVG = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M60 10C40 30 15 60 20 100C25 130 45 150 60 155C75 150 95 130 100 100C105 60 80 30 60 10Z"
      fill="currentColor"
      opacity="0.08"
    />
    <path
      d="M60 10C60 10 60 80 60 155"
      stroke="currentColor"
      strokeWidth="1"
      opacity="0.12"
    />
    <path d="M60 50C45 45 30 55 25 70" stroke="currentColor" strokeWidth="0.8" opacity="0.1" />
    <path d="M60 80C75 75 90 85 95 95" stroke="currentColor" strokeWidth="0.8" opacity="0.1" />
  </svg>
);

const FloralSVG = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.06" />
    <ellipse cx="50" cy="30" rx="8" ry="14" fill="currentColor" opacity="0.05" transform="rotate(0 50 50)" />
    <ellipse cx="50" cy="30" rx="8" ry="14" fill="currentColor" opacity="0.05" transform="rotate(72 50 50)" />
    <ellipse cx="50" cy="30" rx="8" ry="14" fill="currentColor" opacity="0.05" transform="rotate(144 50 50)" />
    <ellipse cx="50" cy="30" rx="8" ry="14" fill="currentColor" opacity="0.05" transform="rotate(216 50 50)" />
    <ellipse cx="50" cy="30" rx="8" ry="14" fill="currentColor" opacity="0.05" transform="rotate(288 50 50)" />
  </svg>
);

export const TopLeftDecoration = () => (
  <div className="absolute top-0 left-0 pointer-events-none text-primary">
    <LeafSVG className="w-32 h-44 -rotate-12 -translate-x-4 -translate-y-4 md:w-48 md:h-64" />
  </div>
);

export const TopRightDecoration = () => (
  <div className="absolute top-0 right-0 pointer-events-none text-primary">
    <LeafSVG className="w-32 h-44 rotate-12 translate-x-4 -translate-y-4 scale-x-[-1] md:w-48 md:h-64" />
  </div>
);

export const FloralAccent = ({ className }: { className?: string }) => (
  <div className={`pointer-events-none text-primary ${className}`}>
    <FloralSVG className="w-20 h-20 md:w-28 md:h-28" />
  </div>
);

export const SectionDivider = () => (
  <div className="flex items-center justify-center gap-4 py-8">
    <div className="h-px flex-1 max-w-[100px] bg-border" />
    <FloralSVG className="w-8 h-8 text-primary opacity-40" />
    <div className="h-px flex-1 max-w-[100px] bg-border" />
  </div>
);
