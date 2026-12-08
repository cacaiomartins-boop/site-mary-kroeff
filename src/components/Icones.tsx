type P = { className?: string };
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  width: 20,
  height: 20,
  "aria-hidden": true,
};

export const IconeWhats = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.4z" />
    <path d="M9 8.6c-.3 2.8 3.4 6.5 6.4 6.3l1-1.5-2.3-1.1-.9 1c-1.2-.5-2.2-1.5-2.7-2.7l.9-.9-1-2.3z" />
  </svg>
);
export const IconeSeta = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);
export const IconeInsta = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="3.8" />
    <path d="M17 7h.01" />
  </svg>
);
export const IconeMail = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M4 7l8 6 8-6" />
  </svg>
);
export const IconePlay = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M8 5.5v13l10.5-6.5z" />
  </svg>
);
