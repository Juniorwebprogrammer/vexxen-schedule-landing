import { ImageResponse } from "next/og";

export const alt = "Vexxen Schedule: your bookings in one place";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#123a31", color: "#ffffff" }}>
        <div style={{ display: "flex", color: "#d7edb7", fontSize: 30, letterSpacing: 6 }}>VEXXEN SCHEDULE</div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 30, fontSize: 100, lineHeight: 1.05, letterSpacing: -4 }}>
          <span>Your bookings.</span>
          <span style={{ color: "#d7edb7" }}>All in one place.</span>
        </div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 32 }}>Calendar, online booking and waiting room</div>
      </div>
    ),
    size,
  );
}
