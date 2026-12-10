import { ImageResponse } from "next/og";
import { defaultFlyerData } from "@/lib/flyerData";

// Image de partage (réseaux sociaux), générée au build
export const alt = "Matteo Dev-Web, développeur web full stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const { identity } = defaultFlyerData;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#0a0a0f",
        color: "#e5e7eb",
      }}
    >
      <div style={{ fontSize: 96, color: "#22d3ee" }}>
        {`${identity.firstName} ${identity.lastName}`}
      </div>
      <div style={{ fontSize: 44, color: "#ff9b42", marginTop: 12 }}>
        {identity.title}
      </div>
      <div style={{ fontSize: 34, marginTop: 48 }}>{identity.catchphrase}</div>
    </div>,
    size,
  );
}
