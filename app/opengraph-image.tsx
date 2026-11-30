import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { property } from "@/data/property";
import { individualRooms } from "@/data/rooms";

export const alt = `${property.name} — ${property.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Read once at module scope: the card never varies per request.
const background = await readFile(join(process.cwd(), "assets/og-background.jpg"));
const dove = await readFile(join(process.cwd(), "assets/og-dove.png"));

const backgroundSrc = `data:image/jpeg;base64,${background.toString("base64")}`;
const doveSrc = `data:image/png;base64,${dove.toString("base64")}`;

const fromZAR = Math.min(...individualRooms.map((room) => room.priceFromZAR));

const highlights = [
  `${property.capacity.bedrooms} Bedrooms`,
  `Sleeps ${property.capacity.maxGuestsWholeHouse}`,
  "Secure Parking",
  "Fast Wi-Fi",
];

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", position: "relative" }}>
        <img src={backgroundSrc} width={1200} height={630} style={{ position: "absolute", top: 0, left: 0 }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "linear-gradient(100deg, rgba(24,18,10,0.94) 0%, rgba(24,18,10,0.86) 38%, rgba(24,18,10,0.35) 70%, rgba(24,18,10,0.15) 100%)",
          }}
        />
        <img src={doveSrc} width={190} height={118} style={{ position: "absolute", top: 54, right: 74, opacity: 0.9 }} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            width: "100%",
            height: "100%",
            padding: "62px 72px",
          }}
        >
          {/* Wordmark */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 40, letterSpacing: 16, color: "#FBF7F1", fontWeight: 300 }}>
              {property.wordmark.line1}
            </div>
            <div style={{ display: "flex", fontSize: 50, letterSpacing: 12, color: "#E0A553", fontWeight: 700, marginTop: 4 }}>
              {property.wordmark.line2}
            </div>
            <div style={{ display: "flex", width: 92, height: 4, background: "#C68A3E", marginTop: 22 }} />
          </div>

          {/* Pitch */}
          <div style={{ display: "flex", flexDirection: "column", marginTop: 8 }}>
            <div style={{ display: "flex", fontSize: 54, lineHeight: 1.18, color: "#FFFFFF", fontWeight: 600, maxWidth: 760 }}>
              {property.tagline}
            </div>
            <div style={{ display: "flex", fontSize: 27, color: "rgba(251,247,241,0.78)", marginTop: 20 }}>
              Private rooms & whole-house stays in {property.location.label}
            </div>
          </div>

          {/* Highlights + footer */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", flexDirection: "row", marginBottom: 30 }}>
              {highlights.map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    fontSize: 23,
                    color: "#FBF7F1",
                    padding: "11px 24px",
                    marginRight: 14,
                    borderRadius: 999,
                    border: "1px solid rgba(251,247,241,0.32)",
                    background: "rgba(251,247,241,0.10)",
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", fontSize: 30, color: "#E0A553", fontWeight: 600 }}>
                From R{fromZAR.toLocaleString("en-ZA")} per night
              </div>
              <div style={{ display: "flex", fontSize: 26, letterSpacing: 2, color: "rgba(251,247,241,0.82)" }}>
                {property.siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
