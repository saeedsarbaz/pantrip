import { ImageResponse } from "next/og";

/**
 * Renders the Pantrip app icon as a PNG: a full-bleed green square with a white
 * cooking pot. Full bleed so it also works as a maskable icon.
 */
export function renderAppIcon(size: number) {
  const pot = Math.round(size * 0.56);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#15803d",
        }}
      >
        {/* lucide "cooking-pot" paths */}
        <svg
          width={pot}
          height={pot}
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 12h20" />
          <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
          <path d="m4 8 16-4" />
          <path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" />
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}
