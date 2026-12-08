import { ImageResponse } from "next/og";

export const alt = "Awais Khan | Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
        padding: "72px",
        background: "#171717",
        color: "#F0EFEA",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "70px",
          right: "90px",
          display: "flex",
          width: "210px",
          height: "210px",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: "65px", display: "flex", width: "90px", height: "125px", borderRadius: "50%", background: "#9BD897" }} />
        <div style={{ position: "absolute", top: "62px", right: 0, display: "flex", width: "125px", height: "90px", borderRadius: "50%", background: "#9BD897" }} />
        <div style={{ position: "absolute", bottom: 0, left: "65px", display: "flex", width: "90px", height: "125px", borderRadius: "50%", background: "#9BD897" }} />
        <div style={{ position: "absolute", top: "62px", left: 0, display: "flex", width: "125px", height: "90px", borderRadius: "50%", background: "#9BD897" }} />
      </div>

      <div
        style={{
          display: "flex",
          marginBottom: "28px",
          color: "#DCCFFF",
          fontSize: "28px",
          fontWeight: 500,
        }}
      >
        Frontend Developer
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: "142px",
          fontWeight: 700,
          letterSpacing: "-8px",
          lineHeight: 0.86,
        }}
      >
        <span>AWAIS</span>
        <span>KHAN</span>
      </div>
      <div
        style={{
          display: "flex",
          maxWidth: "820px",
          marginTop: "38px",
          color: "#8A8A86",
          fontSize: "25px",
          lineHeight: 1.45,
        }}
      >
        Aspiring Fullstack &amp; AI Agent builder. Learning, creating and growing every day.
      </div>
    </div>,
    size,
  );
}
