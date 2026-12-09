import { ImageResponse } from "next/og";

export const alt =
  "IDO Tech · Sistemas que posicionan. Lenguaje que convierte.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0D2630",
          color: "#F7F5F0",
          padding: "56px 68px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          backgroundImage:
            "radial-gradient(circle at 84% 22%, rgba(27, 67, 83, 0.55) 0%, rgba(13, 38, 48, 0) 68%)",
        }}
      >
        {/* Top Brand Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg
              width="58"
              height="58"
              viewBox="0 0 88 88"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="#F7F5F0"
                d="M22.5 17H46.22A27 27 0 0 0 31.39 27.5H26.5Q24 27.5 24 30V56Q24 58.5 26.5 58.5H31.39A27 27 0 0 0 46.22 69H22.5A9 9 0 0 1 13.5 60V26A9 9 0 0 1 22.5 17Z"
              />
              <path
                fill="#E06D53"
                fillRule="evenodd"
                clipRule="evenodd"
                d="M70.89 55.64A21.5 21.5 0 1 0 61.55 62.93L73.4 68.7Q74.7 69.3 74.1 67.9ZM43.7 38.9A2.4 2.4 0 0 1 48.5 38.9V47.1A2.4 2.4 0 0 1 43.7 47.1ZM51.1 34.4A2.4 2.4 0 0 1 55.9 34.4V51.6A2.4 2.4 0 0 1 51.1 51.6ZM58.5 37.4A2.4 2.4 0 0 1 63.3 37.4V48.6A2.4 2.4 0 0 1 58.5 48.6Z"
              />
            </svg>
            <div style={{ display: "flex", alignItems: "baseline", fontSize: "34px", letterSpacing: "-0.02em" }}>
              <span style={{ fontWeight: 800, color: "#F7F5F0" }}>IDO</span>
              <span style={{ fontWeight: 600, color: "#BFD4D2", marginLeft: "8px" }}>
                Tech
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "16px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#BFD4D2",
              fontWeight: 600,
            }}
          >
            CONSULTORA B2B · ROSARIO, AR
          </div>
        </div>

        {/* Center Hero Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "68px",
              lineHeight: 1.06,
              fontWeight: 700,
              letterSpacing: "-0.035em",
            }}
          >
            <span style={{ color: "#F7F5F0" }}>Sistemas que posicionan.</span>
            <span style={{ color: "#FAD3C8" }}>Lenguaje que convierte.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#BFD4D2",
              maxWidth: "900px",
            }}
          >
            SEO en Google &amp; IA (GEO) · WhatsApp Automatizado · Software a
            Medida · Formación IT &amp; IA · Inglés ESP &amp; Equipos
          </div>
        </div>

        {/* Bottom Hairline Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.16)",
            paddingTop: "24px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "19px",
              fontWeight: 600,
              color: "#F7F5F0",
            }}
          >
            www.idotech.com.ar · Rosario, Santa Fe, Argentina
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "18px",
              color: "#FAD3C8",
              fontWeight: 600,
            }}
          >
            Ing. Francisco Bondino &amp; Lic. Jorgelina Vernuccio
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
