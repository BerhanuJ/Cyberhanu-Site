import { ImageResponse } from "next/og";
import { stagingLogo } from "@/lib/staging-logo";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

/** Plain "C" for sites without the placeholder logo. */
const fallbackMark = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 64 64"><path d="M44 23a15 15 0 1 0 0 18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="45" cy="32" r="4.5" fill="#fff"/></svg>',
)}`;

/** Browser tab icon: the white mark on black, so it shows on light and dark tabs. */
export default function Icon() {
  const markSize = stagingLogo ? 80 : 96;
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          borderRadius: 20,
          background: "#141414",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img src={stagingLogo ?? fallbackMark} alt="" width={markSize} height={markSize} />
      </div>
    ),
    size,
  );
}
