import { MENU, DESSERTS } from "@/lib/menu";

const fmt = (n: number) => n.toString();

export function MenuList() {
  return (
    <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
      {MENU.map((section) => (
        <section key={section.title}>
          <h3 className="mb-6 text-[0.78rem] uppercase tracking-[0.18em] text-mute">
            {section.title}
          </h3>
          <ul className="flex flex-col gap-[0.55rem] text-[0.9rem] leading-[1.5] text-ink">
            {section.items.map((item) => (
              <li
                key={item.name}
                className="grid grid-cols-[1fr_auto] items-baseline gap-3"
              >
                <span>{item.name}</span>
                <span className="tabular-nums text-mute">{fmt(item.price)}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="md:col-span-2">
        <h3 className="mb-6 mt-2 text-[0.78rem] uppercase tracking-[0.18em] text-mute">
          Sweet
        </h3>
        <ul className="grid grid-cols-1 gap-[0.55rem] text-[0.9rem] leading-[1.5] text-ink md:grid-cols-2 md:gap-x-16">
          {DESSERTS.map((item) => (
            <li
              key={item.name}
              className="grid grid-cols-[1fr_auto] items-baseline gap-3"
            >
              <span>{item.name}</span>
              <span className="tabular-nums text-mute">{fmt(item.price)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
