import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const siteName = searchParams.get("siteName") ?? "App";
  const description =
    searchParams.get("description") ??
    "Connect brands and creators, run campaigns, and scale partnerships.";
  const templateTitle = searchParams.get("templateTitle");
  const logo = searchParams.get("logo");

  const title = templateTitle ? templateTitle : siteName;
  const subtitle = templateTitle ? siteName : description;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #16213e 100%)",
        fontFamily: "system-ui, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative gradient orb top-right */}
      <div
        style={{
          position: "absolute",
          top: -120,
          right: -120,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(54, 208, 128, 0.25) 0%, transparent 70%)",
        }}
      />
      {/* Decorative gradient orb bottom-left */}
      <div
        style={{
          position: "absolute",
          bottom: -100,
          left: -100,
          width: 350,
          height: 350,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(54, 208, 128, 0.15) 0%, transparent 70%)",
        }}
      />

      {/* Content container */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 80px",
          textAlign: "center",
          maxWidth: 960,
          gap: 24,
          zIndex: 1,
        }}
      >
        {/* Logo / avatar */}
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logo}
            alt={siteName}
            width={80}
            height={80}
            style={{ borderRadius: "50%", objectFit: "cover", marginBottom: 8 }}
          />
        ) : (
          /* App app logo — natural aspect ratio 667:856, rendered at height=80 */
          <svg
            width="62"
            height="80"
            viewBox="0 0 667 856"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginBottom: 8 }}
          >
            <path
              d="M435.718 498.985L166.751 620.409L192.662 346.296L446.302 235.413L435.718 498.985Z"
              fill="#00C968"
            />
            <path
              d="M166.751 622.32C90.1513 578.095 34.2572 505.253 11.3647 419.817C-11.5278 334.381 0.456655 243.35 44.6815 166.751C88.9063 90.1511 161.749 34.2569 247.185 11.3645C332.621 -11.528 423.651 0.456404 500.251 44.6812L333.501 333.501L166.751 622.32Z"
              fill="url(#og_grad0)"
            />
            <path
              d="M446.303 235.413C484.231 257.243 517.475 286.308 544.136 320.947C570.797 355.585 590.354 395.12 601.689 437.294C613.024 479.468 615.916 523.454 610.2 566.742C604.483 610.03 590.27 651.771 568.372 689.583C546.474 727.395 517.32 760.536 482.575 787.116C447.829 813.695 408.172 833.191 365.869 844.492C323.565 855.792 279.443 858.675 236.022 852.976C192.601 847.277 150.731 833.108 112.803 811.277L279.553 523.345L446.303 235.413Z"
              fill="url(#og_grad1)"
            />
            <defs>
              <linearGradient
                id="og_grad0"
                x1="333.501"
                y1="667.001"
                x2="333.501"
                y2="0.000732422"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#00FF84" />
                <stop offset="1" stopColor="#06CD6D" />
              </linearGradient>
              <linearGradient
                id="og_grad1"
                x1="362.928"
                y1="235.413"
                x2="362.928"
                y2="855.821"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#00FF84" />
                <stop offset="1" stopColor="#ABFFD6" />
              </linearGradient>
            </defs>
          </svg>
        )}

        {/* Main title */}
        <div
          style={{
            fontSize: title.length > 40 ? 44 : 56,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.15,
            letterSpacing: "-1px",
          }}
        >
          {title}
        </div>

        {/* Subtitle / siteName */}
        <div
          style={{
            fontSize: 24,
            color: "rgba(255,255,255,0.65)",
            lineHeight: 1.4,
            maxWidth: 680,
          }}
        >
          {subtitle}
        </div>

        {/* Brand badge */}
        <div
          style={{
            marginTop: 16,
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(54, 208, 128, 0.15)",
            border: "1px solid rgba(54, 208, 128, 0.4)",
            borderRadius: 100,
            padding: "8px 20px",
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#36d080",
            }}
          />
          <span style={{ fontSize: 16, color: "#36d080", fontWeight: 600 }}>
            app.io
          </span>
        </div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=3600, immutable",
      },
    },
  );
}
