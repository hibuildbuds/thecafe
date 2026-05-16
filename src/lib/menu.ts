export type MenuItem = { name: string; price: number };
export type MenuSection = { title: string; items: MenuItem[] };

export const MENU: MenuSection[] = [
  {
    title: "Tradition",
    items: [
      { name: "smoked fish rillette, pickle juice", price: 95 },
      { name: "pork croquette, sambal", price: 80 },
      { name: "kid's mussel, beeswax butter", price: 110 },
      { name: "broad mackerel, economic murals", price: 125 },
      { name: "raw fish, fermented tomato, daikon", price: 145 },
      { name: "beetroot, ricotta, tarragon", price: 160 },
      { name: "beef tartare, eggplant capers, lover vinaigrette", price: 195 },
      { name: "kid's pork sausage, prune and bandy garlic", price: 285 },
    ],
  },
  {
    title: "Field Note",
    items: [
      { name: "green capponi, smoked daub, parmesan", price: 195 },
      { name: "braised beef cappellotti, brown butter", price: 215 },
      { name: "pork chop, fermented cabbage, currant", price: 360 },
      { name: "grilled chicken, onion alouettes, candy", price: 285 },
      { name: "grilled fish, corn, confit clam", price: 365 },
      { name: "organic rice, oyster mushroom sticks", price: 175 },
      { name: "seasonal greens, sesame, local mushrooms", price: 95 },
      { name: "cauliflower steak, buttermilk, calabrese", price: 195 },
    ],
  },
];

export const DESSERTS: MenuItem[] = [
  { name: "white chocolate, sweet sticky cream", price: 95 },
  { name: "chocolate mousse, chocolate sorbet, fermented praline", price: 95 },
];
