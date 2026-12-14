import { ImageResponse } from "next/og";
import { site } from "@/content";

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
          backgroundColor: "#FAF7F2",
          color: "#0E0E10",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          border: "1px solid rgba(14, 14, 16, 0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(14, 14, 16, 0.12)",
            paddingBottom: "20px",
            fontSize: "20px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          <span>Portfolio ({site.year})</span>
          <span style={{ color: "#D1122F" }}>{site.location}</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <div
            style={{
              fontSize: "120px",
              lineHeight: 0.92,
              letterSpacing: "-0.03em",
              fontFamily: "Georgia, serif",
              display: "flex",
              gap: "24px",
            }}
          >
            <span>{site.firstName}</span>
            <span style={{ fontStyle: "italic", color: "#D1122F" }}>
              {site.lastName}
            </span>
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "rgba(14, 14, 16, 0.78)",
              marginTop: "12px",
            }}
          >
            {site.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(14, 14, 16, 0.12)",
            paddingTop: "20px",
            fontSize: "18px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(14, 14, 16, 0.65)",
          }}
        >
          <span>{site.email}</span>
          <span>Selected Work · Case Studies</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
