"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";

type Tone = "light" | "dark";

const toneToText: Record<Tone, string> = {
  light: "text-ink",
  dark: "text-cream",
};

const toneToSubtle: Record<Tone, string> = {
  light: "text-mute",
  dark: "text-cream/70",
};

export function Sidebar({ tone = "light" }: { tone?: Tone }) {
  const pathname = usePathname();
  const text = toneToText[tone];
  const subtle = toneToSubtle[tone];

  const taglineParts = SITE.tagline.split(",");
  const taglineA = taglineParts[0] ?? SITE.tagline;
  const taglineB = (taglineParts[1] ?? "").trim();

  return (
    <aside
      className={`pointer-events-none fixed inset-y-0 left-0 z-30 hidden w-[15rem] flex-col justify-between p-8 md:flex ${text}`}
    >
      <div className="pointer-events-auto flex flex-col gap-10">
        <Link
          href="/"
          aria-label="FED — home"
          className="font-display text-[2.75rem] leading-none tracking-[0.02em] transition-opacity hover:opacity-80"
        >
          {SITE.name}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex flex-col gap-[0.4rem] text-[0.82rem] tracking-[0.01em]">
            {SITE.nav.map((item) => {
              const active =
                pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-block transition-opacity hover:opacity-60 ${
                      active ? "opacity-100" : "opacity-70"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div
        className={`pointer-events-auto flex flex-col gap-6 text-[0.78rem] leading-[1.45] ${subtle}`}
      >
        <div>
          <p className={text}>
            {taglineA}
            {taglineB ? "," : ""}
          </p>
          {taglineB && <p className={text}>{taglineB}</p>}
        </div>
        <div>
          <p>{SITE.hours.days}</p>
          <p>{SITE.hours.time}</p>
        </div>
        <address className="not-italic">
          {SITE.address.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </address>
      </div>
    </aside>
  );
}
