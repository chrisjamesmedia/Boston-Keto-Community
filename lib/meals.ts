export type MealListing = {
  id: string;
  name: string;
  category: string;
  location: string;
  summary: string;
  href: string;
  hrefLabel: string;
};

export const mealPartners: MealListing[] = [
  {
    id: "dads-keto-kitchen",
    name: "Dad’s Keto Kitchen",
    category: "Ketogenic meals",
    location: "Worcester / Central MA",
    summary:
      "Therapeutic-ratio ketogenic meals, with pickup and regional delivery across Central Massachusetts.",
    href: "https://www.dadsketo.com/",
    hrefLabel: "dadsketo.com",
  },
  {
    id: "natasha-wellness",
    name: "Natasha Wellness",
    category: "Personal chef",
    location: "Greater Boston",
    summary:
      "Greater Boston personal chef offering custom whole-food ketogenic and metabolic meal prep tailored to individual dietary needs.",
    href: "https://www.natashawellness.com/personal-chef",
    hrefLabel: "natashawellness.com",
  },
  {
    id: "walden-local",
    name: "Walden Local Meat Co.",
    category: "Meat supplier",
    location: "Greater Boston / New England",
    summary:
      "100% grass-fed and pasture-raised meats, with local butcher shops and delivery shares.",
    href: "https://www.waldenlocalmeat.com/butcher-shop/",
    hrefLabel: "waldenlocalmeat.com",
  },
];
