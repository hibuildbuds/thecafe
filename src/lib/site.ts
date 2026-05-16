export const SITE = {
  name: "FED",
  tagline: "Modern Bistro, Locally Sourced Flavors",
  hours: { days: "Wednesday – Sunday", time: "6pm – 11pm" },
  address: {
    lines: [
      "Jl. Kunti I No.117",
      "Seminyak, Kec. Kuta,",
      "Kabupaten Badung,",
      "Bali 80261",
    ],
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Jl.+Kunti+I+No.117+Seminyak+Bali",
  },
  contact: {
    phone: "+62 8214 0216 763",
    email: "reservation@fedbymade.com",
  },
  nav: [
    { label: "About", href: "/about" },
    { label: "Menu", href: "/menu" },
    { label: "Bookings", href: "/bookings" },
    { label: "Store", href: "/store" },
    { label: "Press", href: "/press" },
    { label: "Journal", href: "/journal" },
    { label: "Offers", href: "/offers" },
  ],
} as const;
