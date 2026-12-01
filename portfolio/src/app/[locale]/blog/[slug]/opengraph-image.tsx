import { ImageResponse } from "next/og";
import { getAllPublishedPosts, getPost, isBlogLocale } from "@/lib/blog";

export const alt = "Emirhan Talha Balcı teknik blog makalesi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPublishedPosts().map(({ locale, slug }) => ({ locale, slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isBlogLocale(locale)) return new ImageResponse(<div>Not found</div>);
  const post = getPost(locale, slug);
  if (!post) return new ImageResponse(<div>Not found</div>);

  const languageLabel = locale === "tr" ? "TR" : locale === "de" ? "DE" : "EN";
  const readingLabel =
    locale === "tr"
      ? `${post.readingMinutes} dk okuma`
      : locale === "de"
        ? `${post.readingMinutes} Min. Lesezeit`
        : `${post.readingMinutes} min read`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(circle at 85% 15%, #103b31 0%, #0b1117 38%, #05080c 100%)",
          color: "white",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              background: "#00e599",
              boxShadow: "0 0 30px #00e599",
            }}
          />
          <span
            style={{
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#b7c0ca",
            }}
          >
            TECHNICAL BLOG
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                display: "flex",
                border: "1px solid #00e599",
                borderRadius: 999,
                padding: "8px 18px",
                color: "#00e599",
                fontSize: 19,
                fontWeight: 800,
              }}
            >
              {languageLabel}
            </span>
            <span style={{ color: "#9ca3af", fontSize: 20 }}>{readingLabel}</span>
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 1030,
              fontSize: post.title.length > 58 ? 55 : 66,
              lineHeight: 1.08,
              fontWeight: 900,
              letterSpacing: "-0.035em",
            }}
          >
            {post.title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #26303a",
            paddingTop: 28,
            color: "#d1d5db",
            fontSize: 21,
          }}
        >
          <span>Emirhan Talha Balcı | Computer Engineering &amp; AI</span>
          <span style={{ color: "#00e599" }}>emirhantalhabalci.com</span>
        </div>
      </div>
    ),
    size,
  );
}
