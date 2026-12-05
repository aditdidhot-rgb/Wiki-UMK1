import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { findArticle } from "@/lib/articles";

const bgBase64 = readFileSync(join(process.cwd(), "public/og-bg.jpg")).toString("base64");
const logoBase64 = readFileSync(join(process.cwd(), "public/logo/logo-dark.svg")).toString("base64");

export const alt = "Artikel Wiki UMK";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function titleFontSize(length: number): number {
  if (length <= 60) return 64;
  if (length <= 110) return 52;
  return 44;
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await findArticle(slug);
  if (!article) return new Response("Tidak ditemukan", { status: 404 });

  const fontSize = titleFontSize(article.title.length);
  const clampLongTitle = article.title.length > 160;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          backgroundColor: "#0a1a3a",
          padding: "52px 72px 60px 72px",
          color: "#f8fafc",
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
            top: 0,
            left: 0,
            width: "1200px",
            height: "630px",
            background:
              "linear-gradient(100deg, rgba(10, 26, 58, 1) 0%, rgba(10, 26, 58, 0.98) 48%, rgba(10, 26, 58, 0.72) 100%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "1200px",
            height: "8px",
            background: "linear-gradient(90deg, #d4a537 0%, #f5d061 55%, #003a91 100%)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            position: "relative",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/svg+xml;base64,${logoBase64}`}
            width={168}
            height={112}
            alt=""
          />
          <div
            style={{
              height: "36px",
              width: "2px",
              backgroundColor: "#d4a537",
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: 22,
              color: "#e2e8f0",
              display: "flex",
            }}
          >
            {article.category.name}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "1000px",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              fontSize,
              lineHeight: 1.18,
              color: "#ffffff",
              overflow: "hidden",
              ...(clampLongTitle
                ? {
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                }
                : { display: "flex" }),
            }}
          >
            {article.title}
          </div>
          {article.summary ? (
            <div
              style={{
                fontSize: 28,
                lineHeight: 1.38,
                color: "#cbd5e1",
                maxWidth: "960px",
                overflow: "hidden",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
              }}
            >
              {article.summary}
            </div>
          ) : null}
        </div>
      </div>
    ),
    size,
  );
}
