import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/png";

/** The 1200x630 share image used by opengraph-image / twitter-image files. */
export function renderOgImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  const titleSize = title.length > 42 ? 58 : title.length > 22 ? 72 : 86;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          background: "#050806",
          backgroundImage:
            "radial-gradient(circle at 88% 8%, rgba(34,197,94,0.30), rgba(5,8,6,0) 48%)",
          color: "#f1f5f2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 84,
              height: 84,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 20,
              backgroundImage: "linear-gradient(135deg, #86efac, #16a34a)",
            }}
          >
            <svg width="84" height="84" viewBox="0 0 64 64">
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
          </div>
          <div style={{ display: "flex", marginLeft: 22, fontSize: 46 }}>
            <span style={{ color: "#f1f5f2" }}>Dev</span>
            <span style={{ color: "#22c55e" }}>Toolbox</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 5,
              color: "#4ade80",
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 32,
              color: "#9db0a3",
            }}
          >
            {subtitle}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "#6f8576" }}>
          Free online tools · No sign-up
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
