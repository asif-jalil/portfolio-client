import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/profile";

export const runtime = "nodejs";
export const alt = `${profile.name} · ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand-icon paths (viewBox 0 0 24 24) — github, linkedin, medium, facebook.
const SOCIALS = [
  "M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.12-.31-.54-1.54.12-3.2 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.89.12 3.2.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.21.7.82.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z",
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  "M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42S20.96 8.46 20.96 12ZM24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12Z",
  "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z",
];

export default async function OpengraphImage() {
  const [font, photo] = await Promise.all([
    readFile(join(process.cwd(), "src/fonts/ApfelGrotezk-Regular.otf")),
    readFile(join(process.cwd(), "public/images/asif-card.jpg")),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          backgroundColor: "#16140f",
          color: "#f1efe8",
          padding: "56px",
          gap: "56px",
          fontFamily: "Apfel",
        }}
      >
        {/* left: faithful reproduction of the site's user card */}
        <div style={{ display: "flex", width: "366px" }}>
          <div
            style={{
              display: "flex",
              width: "100%",
              borderRadius: "30px",
              backgroundColor: "#f5f4f0",
              padding: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                position: "relative",
                width: "100%",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              <img
                src={photoSrc}
                width={342}
                height={494}
                style={{ objectFit: "cover" }}
              />
              {/* bottom gradient */}
              <div
                style={{
                  display: "flex",
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "62%",
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0))",
                }}
              />
              {/* monogram */}
              <div
                style={{
                  display: "flex",
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  width: "42px",
                  height: "42px",
                  borderRadius: "42px",
                  backgroundColor: "#ffffff",
                  color: "#16140f",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "17px",
                }}
              >
                AJ
              </div>
              {/* socials */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  gap: "8px",
                }}
              >
                {SOCIALS.map((d, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      width: "34px",
                      height: "34px",
                      borderRadius: "34px",
                      backgroundColor: "#ffffff",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="#16140f">
                      <path d={d} />
                    </svg>
                  </div>
                ))}
              </div>
              {/* bottom content */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  position: "absolute",
                  left: "18px",
                  right: "18px",
                  bottom: "18px",
                  color: "#ffffff",
                }}
              >
                <div style={{ display: "flex", gap: "9px", fontSize: "30px" }}>
                  <div style={{ display: "flex" }}>Hey, I&apos;m</div>
                  <div style={{ display: "flex", color: "#16c95f" }}>Asif</div>
                </div>
                <div
                  style={{
                    display: "flex",
                    fontSize: "14px",
                    color: "rgba(255,255,255,0.78)",
                    marginTop: "8px",
                    lineHeight: 1.4,
                  }}
                >
                  I help founders &amp; agencies build high-converting websites &amp;
                  platforms.
                </div>
                <div
                  style={{
                    display: "flex",
                    height: "1px",
                    backgroundColor: "rgba(255,255,255,0.22)",
                    marginTop: "13px",
                    marginBottom: "13px",
                  }}
                />
                <div style={{ display: "flex", gap: "8px" }}>
                  <div
                    style={{
                      display: "flex",
                      backgroundColor: "#16c95f",
                      color: "#05331a",
                      borderRadius: "999px",
                      padding: "8px 16px",
                      fontSize: "15px",
                    }}
                  >
                    Book a call
                  </div>
                  <div
                    style={{
                      display: "flex",
                      border: "1px solid rgba(255,255,255,0.4)",
                      color: "#ffffff",
                      borderRadius: "999px",
                      padding: "8px 16px",
                      fontSize: "15px",
                    }}
                  >
                    Download CV
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* right: headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: "space-between",
            paddingTop: "6px",
            paddingBottom: "6px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", fontSize: "24px", color: "#a8a39a" }}>
              asif.pw
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "20px",
                color: "#a8a39a",
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: "11px",
                  height: "11px",
                  borderRadius: "11px",
                  backgroundColor: "#16c95f",
                }}
              />
              Available for work
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: "26px",
                color: "#16c95f",
                marginBottom: "16px",
              }}
            >
              Full-Stack Developer · Founder of Vormic
            </div>
            <div style={{ display: "flex", fontSize: "92px", lineHeight: 1 }}>
              Asif Jalil
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "32px",
                color: "#cfcabf",
                marginTop: "22px",
                maxWidth: "600px",
              }}
            >
              High-converting websites, scalable platforms &amp; custom software.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "14px",
              fontSize: "22px",
              color: "#8c877e",
            }}
          >
            <div style={{ display: "flex" }}>React</div>
            <div style={{ display: "flex" }}>·</div>
            <div style={{ display: "flex" }}>Next.js</div>
            <div style={{ display: "flex" }}>·</div>
            <div style={{ display: "flex" }}>Node.js</div>
            <div style={{ display: "flex" }}>·</div>
            <div style={{ display: "flex" }}>TypeScript</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Apfel", data: font, weight: 400, style: "normal" }],
    },
  );
}
