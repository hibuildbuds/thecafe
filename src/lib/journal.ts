export type JournalCard =
  | {
      kind: "image";
      src: string;
      alt: string;
      title: string;
      date: string;
      ratio?: string;
    }
  | {
      kind: "poster";
      title: string;
      date: string;
      headline: string;
      sub?: string;
      bg: string;
      fg: string;
      ratio?: string;
    };

const uns = (id: string) =>
  `https://images.unsplash.com/${id}?w=1200&q=75&auto=format&fit=crop`;

export const JOURNAL: JournalCard[] = [
  {
    kind: "image",
    src: uns("photo-1546069901-ba9599a7e63c"),
    alt: "Garden bowl on a marble table",
    title: "FED Select: Where to Eat in Seminyak",
    date: "02/10/26",
    ratio: "4/3",
  },
  {
    kind: "poster",
    title: "FED x AKROSS",
    date: "10/14/25",
    headline: "FED x AKROSS",
    sub: "All night long. Two for one.",
    bg: "#1240ff",
    fg: "#f7f6ee",
    ratio: "4/5",
  },
  {
    kind: "poster",
    title: "FED x Tatsuya Recap",
    date: "07/31/25",
    headline: "Get fed with TATSUYA SHINKAI",
    sub: "Saturday, 31 July",
    bg: "#f7f6ee",
    fg: "#0e0e0e",
    ratio: "4/5",
  },
  {
    kind: "poster",
    title: "FED x Valentine",
    date: "02/10/26",
    headline: "Valentine's Day",
    sub: "A six-course love letter.",
    bg: "#ffe4ec",
    fg: "#8d1a3a",
    ratio: "4/5",
  },
  {
    kind: "image",
    src: uns("photo-1517248135467-4c7edcad34c4"),
    alt: "Open kitchen at FED",
    title: "FED x Televisi Star",
    date: "10/14/25",
    ratio: "4/3",
  },
  {
    kind: "image",
    src: uns("photo-1604908176997-125f25cc6f3d"),
    alt: "A new dish from the seasonal menu",
    title: "FED New Menu",
    date: "07/24/25",
    ratio: "4/5",
  },
  {
    kind: "image",
    src: uns("photo-1532634922-8fe0b757fb13"),
    alt: "Late-night cheers at the bar",
    title: "FED x Spoons Recap",
    date: "02/03/26",
    ratio: "4/3",
  },
  {
    kind: "poster",
    title: "FED Buy 2 Get One Free",
    date: "10/14/25",
    headline: "Every Friday — Buy 2 Get 1 Free",
    sub: "All cocktails, all night.",
    bg: "#f7f6ee",
    fg: "#0e0e0e",
    ratio: "4/5",
  },
  {
    kind: "image",
    src: uns("photo-1574936145840-28808d77a0b6"),
    alt: "FED Casa Perth restaurant interior",
    title: "FED x Casa Perth",
    date: "07/24/25",
    ratio: "4/3",
  },
  {
    kind: "poster",
    title: "Celebrate Christmas in Bali at FED",
    date: "12/12/25",
    headline: "A Bali Christmas, at the table.",
    sub: "Open through the holidays.",
    bg: "#0e3a1c",
    fg: "#f1e2c3",
    ratio: "4/5",
  },
];
