import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "SPS Nexus Tech — human-led customer support outsourcing from India for businesses in the USA, UK and Canada";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "66px 76px",
          backgroundColor: "#0b1f35",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 430,
            height: 430,
            borderRadius: 215,
            border: "2px solid rgba(168,213,68,0.22)",
            right: -95,
            top: -175,
            display: "flex",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div style={{ width: 15, height: 38, borderRadius: 8, backgroundColor: "#a8d544" }} />
            <div style={{ width: 15, height: 38, borderRadius: 8, backgroundColor: "#19a6a6" }} />
            <div style={{ width: 15, height: 38, borderRadius: 8, backgroundColor: "#74a5d6" }} />
          </div>
          <div style={{ fontSize: 25, fontWeight: 800, letterSpacing: 5 }}>
            SPS NEXUS TECH
          </div>
          <div
            style={{
              marginLeft: 10,
              border: "1px solid rgba(255,255,255,0.28)",
              borderRadius: 20,
              padding: "8px 15px",
              fontSize: 15,
              color: "#cbd8e6",
              letterSpacing: 1,
            }}
          >
            PRIVATE LIMITED
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 980, gap: 22 }}>
          <div style={{ fontSize: 65, lineHeight: 1.08, fontWeight: 750, letterSpacing: -2 }}>
            Human-led customer support outsourcing
          </div>
          <div style={{ fontSize: 27, lineHeight: 1.35, color: "#cfdae7" }}>
            Planned in India for businesses across the United States, United Kingdom and Canada.
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 7 }}>
            {["INBOUND CALLS", "EMAIL SUPPORT", "BACK-OFFICE OPERATIONS"].map((label) => (
              <div
                key={label}
                style={{
                  border: "1px solid rgba(255,255,255,0.24)",
                  borderRadius: 24,
                  padding: "10px 17px",
                  fontSize: 14,
                  color: "#d9e5ef",
                  letterSpacing: 1,
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.22)",
            paddingTop: 20,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            color: "#c4d2e0",
          }}
        >
          <div>SPS Nexus Tech Private Limited</div>
          <div>www.iabhishekshukla.com</div>
        </div>
      </div>
    ),
    size
  );
}
