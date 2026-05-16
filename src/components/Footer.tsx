import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-ink/10 pt-10 pb-12 text-[0.78rem] leading-[1.55] text-mute md:mt-24">
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-[auto_1fr_1fr_1fr] md:gap-x-12">
        <Link
          href="/"
          aria-label="FED — home"
          className="font-display text-[1.6rem] leading-none tracking-[0.02em] text-ink md:text-[2rem]"
        >
          {SITE.name}
        </Link>

        <div>
          <p className="text-ink">{SITE.tagline.split(",")[0]},</p>
          <p className="text-ink">{SITE.tagline.split(",")[1].trim()}</p>
          <p className="mt-3">{SITE.hours.days}</p>
          <p>{SITE.hours.time}</p>
        </div>

        <div>
          <p className="mb-2 text-ink">Location</p>
          {SITE.address.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <div>
          <p className="mb-2 text-ink">Contact</p>
          <p>
            <a
              href={`tel:${SITE.contact.phone.replace(/\s/g, "")}`}
              className="transition-opacity hover:opacity-70"
            >
              {SITE.contact.phone}
            </a>
          </p>
          <p>
            <a
              href={`mailto:${SITE.contact.email}`}
              className="transition-opacity hover:opacity-70"
            >
              {SITE.contact.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
