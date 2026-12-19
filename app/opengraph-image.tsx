import { ImageResponse } from "next/og";
import { BRAND_NAME, BRAND_TAGLINE, SITE_URL } from "@/lib/brand";

export const alt = `${BRAND_NAME} — ${BRAND_TAGLINE}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function getSiteHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/^www\./, "");
  }
}

export default async function OpenGraphImage() {
  const domain = getSiteHostname(SITE_URL);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#0E1012",
          backgroundImage:
            "radial-gradient(circle at 18% 12%, rgba(224, 138, 102, 0.22), transparent 46%), radial-gradient(circle at 86% 84%, rgba(180, 83, 47, 0.20), transparent 48%)",
          color: "#F2F3F4",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top status row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "#15181B",
              border: "1px solid #25292D",
              fontSize: "20px",
              color: "#F2F3F4",
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                backgroundColor: "#10B981",
              }}
            />
            <span>Taking on new website projects</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "#15181B",
              border: "1px solid #25292D",
              fontSize: "20px",
              color: "#98A0A8",
            }}
          >
            {domain}
          </div>
        </div>

        {/* Center studio message */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "26px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#E08A66",
            }}
          >
            {BRAND_NAME}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "66px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#F2F3F4",
            }}
          >
            {BRAND_TAGLINE}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#98A0A8",
            }}
          >
            Pages open instantly, look great on any screen, and help customers
            find you on Google.
          </div>
        </div>

        {/* Bottom benefit pills & WhatsApp callout */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                display: "flex",
                padding: "12px 20px",
                borderRadius: "14px",
                backgroundColor: "#121218",
                border: "1px solid #22222E",
                fontSize: "20px",
                color: "#FAFAFC",
              }}
            >
              Pages open instantly
            </div>
            <div
              style={{
                display: "flex",
                padding: "12px 20px",
                borderRadius: "14px",
                backgroundColor: "#121218",
                border: "1px solid #22222E",
                fontSize: "20px",
                color: "#FAFAFC",
              }}
            >
              Looks great on any screen
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "14px 26px",
              borderRadius: "16px",
              backgroundColor: "#B4532F",
              color: "#F4F5F6",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            <span>Chat on WhatsApp</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
