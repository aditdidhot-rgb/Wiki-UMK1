import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const bgBase64 = readFileSync(join(process.cwd(), "public/og-bg.jpg")).toString("base64");

export const alt = "Wiki UMK";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#0b1d3f",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/jpeg;base64,${bgBase64}`}
          width={1200}
          height={630}
          alt=""
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "1200px",
            height: "630px",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "48px",
            top: "406px",
            maxWidth: "490px",
            display: "flex",
            alignItems: "center",
            gap: "14px",
            backgroundColor: "rgba(255, 255, 255, 0.94)",
            borderRadius: "12px",
            padding: "14px 20px 14px 16px",
          }}
        >
          <div
            style={{
              width: "5px",
              height: "52px",
              backgroundColor: "#d4a537",
              borderRadius: "3px",
              display: "flex",
              flexShrink: 0,
            }}
          />
          <div
            style={{
              fontSize: 22,
              lineHeight: 1.4,
              color: "#0b1d3f",
              display: "flex",
            }}
          >
            Informasi akademik dan kegiatan mahasiswa Universitas Muria Kudus.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
