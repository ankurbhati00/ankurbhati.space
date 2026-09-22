import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { portfolio } from "@/data/portfolio";

export const alt = `${portfolio.profile.name} — ${portfolio.profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontPath = (file: string) => join(process.cwd(), "app/fonts", file);

export default async function OpenGraphImage() {
  const [regular, semibold, mono] = await Promise.all([
    readFile(fontPath("Geist-Regular.ttf")),
    readFile(fontPath("Geist-SemiBold.ttf")),
    readFile(fontPath("GeistMono-Regular.ttf")),
  ]);
  const { profile } = portfolio;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#fbfaf7",
          color: "#1c1a17",
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: "Geist Mono",
            fontSize: 22,
            letterSpacing: 3,
            color: "#6b665f",
          }}
        >
          <span>{profile.name.toUpperCase()}</span>
          <span>{profile.location.toUpperCase()}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Geist Mono", fontSize: 24, color: "#4759c9" }}>
            {`${profile.role} · ${profile.company}`}
          </div>
          <div
            style={{
              marginTop: 22,
              maxWidth: 980,
              fontSize: 70,
              fontWeight: 600,
              letterSpacing: -2.5,
              lineHeight: 1.06,
            }}
          >
            {profile.headline}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {profile.coreStack.map((item) => (
            <div
              key={item}
              style={{
                border: "1px solid #dcd8d0",
                borderRadius: 12,
                padding: "10px 18px",
                fontSize: 22,
                color: "#3d3935",
                background: "#ffffff",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
