import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { Mosaic, type MosaicItem } from "@/components/Mosaic";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site";

const uns = (id: string, w = 1600, q = 75) =>
  `https://images.unsplash.com/${id}?w=${w}&q=${q}&auto=format&fit=crop`;

const grid: MosaicItem[] = [
  { src: uns("photo-1551218808-94e220e084d2"), alt: "Chef finely chopping herbs", ratio: "3/4" },
  { src: uns("photo-1556910103-1c02745aae4d"), alt: "Two cooks plating dishes together", ratio: "3/2", span: 2 },
  { src: uns("photo-1466637574441-749b8f19452f"), alt: "Cutting board with fresh seasonal produce", ratio: "1/1" },
  { src: uns("photo-1546069901-ba9599a7e63c"), alt: "Composed vegetable bowl shot from above", ratio: "1/1" },
  { src: uns("photo-1604908176997-125f25cc6f3d"), alt: "Slow-cooked dish in a copper pan", ratio: "3/4" },
  { src: uns("photo-1543353071-873f17a7a088"), alt: "Plated steak with charred broccolini and red wine jus", ratio: "3/4" },
  { src: uns("photo-1577303935007-0d306ee638cf"), alt: "A Sunday spread of shared dishes on a wooden table", ratio: "3/2", span: 2 },
  { src: uns("photo-1532634922-8fe0b757fb13"), alt: "Friends clinking beer glasses across a shared meal", ratio: "1/1" },
];

export default function AboutPage() {
  return (
    <PageShell>
      {/* Intro: two columns of small copy */}
      <header className="grid grid-cols-1 gap-10 pb-16 md:grid-cols-2 md:gap-16 md:pb-24">
        <Reveal as="div" className="text-[0.86rem] leading-[1.6] text-mute">
          <p className="mb-4 text-ink">Contact</p>
          <p>{SITE.contact.email}</p>
          <p>{SITE.contact.phone}</p>
          <p className="mt-4 text-ink">Location</p>
          {SITE.address.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </Reveal>
        <Reveal
          as="p"
          delay={0.1}
          className="font-display text-[1.35rem] leading-[1.45] text-ink md:text-[1.55rem]"
        >
          A Balinese-owned restaurant and bar in Seminyak&rsquo;s creative
          quarter — born from a love of seasonal ingredients, neighbourhood
          hospitality, and the quiet ritual of a long meal shared at golden
          hour.
        </Reveal>
      </header>

      {/* Wide hero photo */}
      <Reveal as="div" className="relative mb-16 aspect-[16/9] w-full overflow-hidden md:mb-24">
        <Image
          src={uns("photo-1592861956120-e524fc739696", 2200)}
          alt="The FED team gathered behind the bar at the end of service"
          fill
          sizes="(max-width: 768px) 100vw, 75vw"
          priority
          style={{ objectFit: "cover", objectPosition: "center 60%" }}
        />
      </Reveal>

      {/* Body */}
      <div className="mx-auto mb-16 max-w-2xl text-[0.95rem] leading-[1.75] text-ink md:mb-24">
        <Reveal as="p" className="mb-5">
          FED began as a way to feed our friends. Over a decade later, that
          impulse hasn&rsquo;t changed: cook with what&rsquo;s good this week,
          set a table that invites people to stay, pour something honest into
          their glass, and let the night unfold.
        </Reveal>
        <Reveal as="p" delay={0.05} className="mb-5">
          Our kitchen leans on the gardens and waters around us — leaves and
          roots from highland farms, fish landed that morning, fruit that needs
          no decoration. We treat tradition as a starting point rather than a
          finishing line: a Balinese sambal beside a slow-braised shoulder; a
          local rice grown by a family we know, sharpened by something sour and
          sharp from elsewhere.
        </Reveal>
        <Reveal as="p" delay={0.1}>
          The room was built by hand from timber, brass, and patience. The
          music is loud enough to lean in. The lights stay low. There is no
          spectacle here, only the company of a meal made with care.
        </Reveal>
      </div>

      {/* 9-image mosaic */}
      <section className="mb-16 md:mb-24">
        <Mosaic items={grid} />
      </section>

      {/* Pull quote */}
      <Reveal
        as="p"
        className="mx-auto max-w-3xl text-center font-display text-[1.35rem] leading-[1.5] text-mute md:text-[1.75rem]"
      >
        &ldquo;Today, FED is more than just a restaurant. It&rsquo;s a place
        where stories are shared, friendships are made, and meals are
        remembered.&rdquo;
      </Reveal>
    </PageShell>
  );
}
