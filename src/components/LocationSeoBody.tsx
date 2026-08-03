import Link from "next/link";
import { Fragment } from "react";
import { siteConfig } from "@/data/site";

/**
 * Renders location long-form copy with ## / ### markdown-style headings
 * and auto-links common internal paths written as [[label|/path]].
 */
export default function LocationSeoBody({
  content,
  areaName,
}: {
  content: string;
  areaName: string;
}) {
  const blocks = content
    .trim()
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="prose-dark">
      {blocks.map((block, i) => {
        if (block.startsWith("### ")) {
          return (
            <h3 key={i} className="!mt-8">
              {block.replace(/^###\s+/, "")}
            </h3>
          );
        }
        if (block.startsWith("## ")) {
          return (
            <h2 key={i} className="!mt-10">
              {block.replace(/^##\s+/, "")}
            </h2>
          );
        }
        return <p key={i}>{renderInline(block)}</p>;
      })}

      <div className="not-prose my-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a href={siteConfig.social.tel} className="btn-primary min-w-[220px]">
          📞 Call {siteConfig.phone}
        </a>
        <a
          href={siteConfig.social.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp min-w-[220px]"
        >
          💬 WhatsApp {siteConfig.phone}
        </a>
      </div>
      <p className="text-center text-sm text-white/40">
        Book verified companions in {areaName} with {siteConfig.name} — no advance payment.
      </p>
    </div>
  );
}

function renderInline(text: string) {
  // [[Label|/path]] → Link
  const parts = text.split(/(\[\[[^\]]+\]\])/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[\[([^\]|]+)\|([^\]]+)\]\]$/);
    if (m) {
      return (
        <Link key={i} href={m[2]} className="text-gold hover:underline">
          {m[1]}
        </Link>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
