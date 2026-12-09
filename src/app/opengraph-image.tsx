import { ImageResponse } from "next/og";

// Generated share card. Lives here so the root layout's openGraph and twitter
// metadata pick it up automatically for every route that does not override it.
export const alt =
  "The Home Show at Nexus Center, April 24 and 25, 2027, Utica NY";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// Brand tokens from globals.css, converted from oklch since satori does not
// support oklch: --primary and --foreground respectively.
const PRIMARY = "#0089A7";
const INK = "#0B0D11";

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
          backgroundColor: INK,
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: PRIMARY,
          }}
        >
          April 24 and 25, 2027
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 112,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -4,
              color: "#FFFFFF",
            }}
          >
            The Home Show
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 56,
              fontWeight: 500,
              marginTop: 8,
              color: PRIMARY,
            }}
          >
            at Nexus Center
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 26,
            color: "rgba(255,255,255,0.72)",
          }}
        >
          <div style={{ display: "flex" }}>
            Utica University Nexus Center, Utica NY
          </div>
          <div style={{ display: "flex", color: PRIMARY, fontWeight: 700 }}>
            homeshowatnexuscenter.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
