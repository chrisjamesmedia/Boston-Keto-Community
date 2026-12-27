export type MealListing = {
  id: string;
  name: string;
  category: string;
  location: string;
  summary: string;
  href: string;
  hrefLabel: string;
};

export const featuredMealPartner: MealListing = {
  id: "dads-keto-kitchen",
  name: "Dad’s Keto Kitchen",
  category: "Featured partner",
  location: "Worcester, MA",
  summary:
    "119 Shrewsbury St, Worcester, MA. Keto meal prep, bakery, and therapeutic-ratio meals, with Thursday–Saturday pickup and delivery across Central Massachusetts towns. Dad’s is not delivering to Boston yet.",
  href: "https://www.dadsketo.com/",
  hrefLabel: "dadsketo.com",
};

export const greaterBostonMealGuide: MealListing[] = [
  {
    id: "tough-cookies",
    name: "Tough Cookies",
    category: "Meal prep",
    location: "Greater Boston",
    summary:
      "Local meal prep cooked just outside Boston, with a Keto-Friendly filter and zero seed oils. Useful when you want ready-to-heat meals for the week.",
    href: "https://www.toughcookies.com/",
    hrefLabel: "toughcookies.com",
  },
  {
    id: "eatfit-247",
    name: "EatFit 24/7",
    category: "Meal prep",
    location: "Beverly, MA",
    summary:
      "Beverly kitchen with Sunday delivery to Boston, Cambridge, and Somerville. Chef-prepared meals with macros listed on each item.",
    href: "https://eatfitfood247.com/",
    hrefLabel: "eatfitfood247.com",
  },
  {
    id: "white-lion",
    name: "White Lion Baking Company",
    category: "Bakery",
    location: "Waban / Newton",
    summary:
      "Grain-free bakery with keto quiche and keto crackers. The Newton shop is open Wednesday–Saturday.",
    href: "https://www.whitelionbaking.com/",
    hrefLabel: "whitelionbaking.com",
  },
  {
    id: "walden-local",
    name: "Walden Local Butcher Shop",
    category: "Butcher",
    location: "South End, Boston",
    summary:
      "100% grass-fed meats, organ meats, marrow bones, and house beef bone broth at 316 Shawmut Ave.",
    href: "https://www.waldenlocalmeat.com/butcher-shop/",
    hrefLabel: "waldenlocalmeat.com",
  },
  {
    id: "savenors",
    name: "Savenor’s Butchery",
    category: "Butcher",
    location: "Cambridge, MA",
    summary:
      "Cambridge butcher shop with dry-aged prime beef, marrow bones, oxtail, and ossobuco.",
    href: "https://savenorsbutchery.com/",
    hrefLabel: "savenorsbutchery.com",
  },
  {
    id: "mooo-beacon-hill",
    name: "MOOO Beacon Hill",
    category: "Dining out",
    location: "Beacon Hill, Boston",
    summary:
      "Beacon Hill steakhouse with prime cuts and keto vegetable sides.",
    href: "https://mooorestaurant.com/",
    hrefLabel: "mooorestaurant.com",
  },
  {
    id: "stockyard",
    name: "The Stockyard",
    category: "Dining out",
    location: "Brighton, Boston",
    summary:
      "Brighton steakhouse with prime cuts, Scottish salmon, and keto vegetable sides.",
    href: "https://www.stockyardrestaurant.com/",
    hrefLabel: "stockyardrestaurant.com",
  },
  {
    id: "toro",
    name: "Toro",
    category: "Dining out",
    location: "South End, Boston",
    summary:
      "South End Spanish tapas with straightforward keto-friendly plates such as jamón, chorizo, garlic shrimp, lamb chops, and NY strip.",
    href: "https://www.toro-restaurant.com/",
    hrefLabel: "toro-restaurant.com",
  },
];
