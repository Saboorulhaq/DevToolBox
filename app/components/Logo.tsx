import Link from "next/link";

/** The DevToolbox mark: a toolbox with code brackets. Same artwork as app/icon.svg. */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg
      className="logo-mark"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="DevToolbox logo"
    >
      <defs>
        <linearGradient
          id="dtb-logo-g"
          x1="8"
          y1="4"
          x2="56"
          y2="62"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#86efac" />
          <stop offset="1" stopColor="#16a34a" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#dtb-logo-g)" />
      <path
        d="M23 25v-5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v5"
        fill="none"
        stroke="#052e16"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <rect x="12" y="24" width="40" height="29" rx="7" fill="#052e16" />
      <path
        d="M28.5 33.5 22 39l6.5 5.5M35.5 33.5 42 39l-6.5 5.5"
        fill="none"
        stroke="#86efac"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ size = 34 }: { size?: number }) {
  return (
    <Link className="brand" href="/" aria-label="DevToolbox home">
      <LogoMark size={size} />
      <span className="brand-text">
        Dev<span className="accent">Toolbox</span>
      </span>
    </Link>
  );
}
