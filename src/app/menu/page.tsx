import Image from "next/image";
import { Sidebar } from "@/components/Sidebar";
import { Footer } from "@/components/Footer";
import { MenuList } from "@/components/MenuList";
import { CTAStrip } from "@/components/CTAStrip";
import { Reveal } from "@/components/Reveal";

const uns = (id: string, w = 1600, q = 75) =>
  `https://images.unsplash.com/${id}?w=${w}&q=${q}&auto=format&fit=crop`;

const strip = [
  { src: uns("photo-1414235077428-338989a2e8c0"), alt: "Plated course at golden hour" },
  { src: uns("photo-1543353071-873f17a7a088"), alt: "Slow-cooked beef rib with greens" },
  { src: uns("photo-1604908176997-125f25cc6f3d"), alt: "Spiced braise in a copper pan" },
  { src: uns("photo-1546069901-ba9599a7e63c"), alt: "Garden bowl with seasonal vegetables" },
];

export default function MenuPage() {
  return (
    <>
      <Sidebar tone="light" />
      <div className="md:pl-[15rem]">
        {/* Hero food close-up — sits to the right of the sidebar */}
        <Reveal
          as="div"
          className="relative h-[72svh] w-full overflow-hidden bg-ink md:h-[86svh]"
        >
          <Image
            src={uns("photo-1604908176997-125f25cc6f3d", 2400)}
            alt="A spiced shared dish at the centre of the table"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 80vw"
            style={{ objectFit: "cover", objectPosition: "center 40%" }}
          />
        </Reveal>

        <div className="mx-auto max-w-3xl px-6 py-20 md:px-12 md:py-28">
          <Reveal
            as="p"
            className="text-center text-[0.95rem] leading-[1.7] text-ink"
          >
            At FED, our menu is always evolving. Inspired by Bali&rsquo;s local
            produce and Melbourne&rsquo;s dining rooms, we cook up dishes based
            on the season and our creative mood. We offer both a la carte and a
            set menu, designed for sharing and enjoying together. Pair your
            meal with our curated wines, crafted cocktails, or a late-night
            drink at the bar.
          </Reveal>
          <Reveal as="div" delay={0.05}>
            <CTAStrip
              eyebrow="Try something quieter"
              label="Continue to Lunar Pad"
              href="/lunar-pad"
            />
          </Reveal>
          <Reveal as="div" delay={0.05}>
            <MenuList />
          </Reveal>
        </div>

        {/* Bottom food strip */}
        <section className="grid grid-cols-2 gap-2 px-2 md:grid-cols-4 md:gap-3 md:px-3">
          {strip.map((s, i) => (
            <Reveal
              key={s.src}
              as="div"
              delay={i * 0.06}
              className="relative aspect-[4/5] overflow-hidden bg-cream"
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.04]"
              />
            </Reveal>
          ))}
        </section>

        <div className="px-6 pb-2 md:px-12">
          <Footer />
        </div>
      </div>
    </>
  );
}
