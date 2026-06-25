type IconProps = { size?: number; className?: string };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const TruckIcon = ({ size = 30, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <path d="M3 6h11v9H3z" />
    <path d="M14 9h4l3 3v3h-7z" />
    <circle cx="7" cy="18" r="1.8" />
    <circle cx="17.5" cy="18" r="1.8" />
  </svg>
);

export const GlobeIcon = ({ size = 30, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
  </svg>
);

export const ContainerIcon = ({ size = 30, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <rect x="3" y="6" width="18" height="12" rx="1" />
    <path d="M7 6v12M12 6v12M17 6v12" />
  </svg>
);

export const RailIcon = ({ size = 30, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <rect x="6" y="3" width="12" height="13" rx="2" />
    <path d="M6 9h12M9.5 16l-2 4M14.5 16l2 4M4 12h2M18 12h2" />
    <circle cx="9" cy="12.5" r="0.6" fill="currentColor" />
    <circle cx="15" cy="12.5" r="0.6" fill="currentColor" />
  </svg>
);

export const RouteIcon = ({ size = 30, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <circle cx="6" cy="19" r="2.2" />
    <circle cx="18" cy="5" r="2.2" />
    <path d="M8 18c6 0 4-13 10-13M6 16.8V12M18 7.2V12" />
  </svg>
);

export const ArrowIcon = ({ size = 16, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const TickIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export const PhoneIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export const MailIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const PinIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <path d="M20 10c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);
