import { ImageResponse } from "next/og";
import { BRAND_NAME } from "@/lib/brand";
import { getHealthCheckReport } from "@/lib/health-check/store";

export const alt = `${BRAND_NAME} Website Health Check Report`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function HealthCheckOpenGraphImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const report = await getHealthCheckReport(id);

  const hostname = report?.hostname || "Website Health Check";
  const score = report?.score ?? null;
  const grade = report?.grade || "Plain-English Report";
  const accent =
    score === null
      ? "#E08A66"
      : score >= 80
        ? "#10B981"
        : score >= 50
          ? "#F59E0B"
          : "#F43F5E";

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
            "radial-gradient(circle at 18% 12%, rgba(224, 138, 102, 0.22), transparent 46%)",
          color: "#F2F3F4",
          fontFamily: "sans-serif",
        }}
      >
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
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "#15181B",
              border: "1px solid #25292D",
              fontSize: "20px",
              color: "#98A0A8",
            }}
          >
            Free Website Health Check
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "40px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              maxWidth: "740px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: "56px",
                fontWeight: 800,
                lineHeight: 1.1,
                color: "#F2F3F4",
              }}
            >
              {hostname}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "30px",
                fontWeight: 600,
                color: accent,
              }}
            >
              {grade}
            </div>
          </div>

          {score !== null ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                width: "240px",
                height: "240px",
                borderRadius: "36px",
                backgroundColor: "#15181B",
                border: `4px solid ${accent}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: "76px",
                  fontWeight: 800,
                  color: accent,
                  lineHeight: 1,
                }}
              >
                {score}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: "24px",
                  color: "#98A0A8",
                  marginTop: "8px",
                }}
              >
                out of 100
              </div>
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "22px",
            color: "#98A0A8",
          }}
        >
          <span>Speed · Security · Google · Mobile · WhatsApp</span>
          <span style={{ color: "#E08A66", fontWeight: 700 }}>
            Check yours free →
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
