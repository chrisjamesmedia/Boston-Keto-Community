export const directoryCategories = [
  "Clinicians",
  "Dietitians",
  "Coaches",
  "Community Resources",
  "Meal Providers",
] as const;

export type DirectoryCategory = (typeof directoryCategories)[number];

export type DirectoryListing = {
  id: string;
  name: string;
  role: string;
  category: DirectoryCategory;
  location: string;
  focus: string;
  href: string;
  hrefLabel: string;
};

export const directoryListings: DirectoryListing[] = [
  {
    id: "mh2",
    name: "MH² (MH Squared)",
    role: "Clinic",
    category: "Clinicians",
    location: "Wellesley, MA",
    focus:
      "Clinic founded by Dr. Christopher Palmer offering ketogenic therapy, a 12-week Keto Collaborative, and health coaching.",
    href: "https://mh2.health/",
    hrefLabel: "mh2.health",
  },
  {
    id: "accord",
    name: "Accord",
    role: "Residential metabolic psychiatry program",
    category: "Clinicians",
    location: "Arlington, MA",
    focus: "Residential metabolic psychiatry program affiliated with Ellenhorn.",
    href: "https://accordmh.com/",
    hrefLabel: "accordmh.com",
  },
  {
    id: "advanced-ketogenic-therapies",
    name: "Advanced Ketogenic Therapies",
    role: "Clinician-led ketogenic metabolic therapy practice",
    category: "Dietitians",
    location: "Online",
    focus:
      "Clinician-led ketogenic metabolic therapy practice founded by Registered Dietitian Nutritionist Denise Potter, offering personalized one-on-one nutrition coaching for mental health, neurological, metabolic, and migraine care, plus clinician education.",
    href: "https://advancedketogenictherapies.com/",
    hrefLabel: "advancedketogenictherapies.com",
  },
  {
    id: "metabolic-collective",
    name: "Metabolic Collective",
    role: "Nonprofit peer community",
    category: "Community Resources",
    location: "Online / National 501(c)(3)",
    focus: "Grassroots peer support groups, volunteer opportunities, and community resources.",
    href: "https://metaboliccollective.org/",
    hrefLabel: "metaboliccollective.org",
  },
  {
    id: "metabolic-mind",
    name: "Metabolic Mind",
    role: "Nonprofit metabolic psychiatry initiative",
    category: "Community Resources",
    location: "Online / Nonprofit",
    focus:
      "Nonprofit initiative of Baszucki Group advancing metabolic psychiatry through research, free clinician education, lived-experience stories, and the free THINK+SMART framework.",
    href: "https://www.metabolicmind.org/",
    hrefLabel: "metabolicmind.org",
  },
  {
    id: "dads-keto-kitchen",
    name: "Dad's Keto Kitchen",
    role: "Keto meal prep and bakery",
    category: "Meal Providers",
    location: "Worcester, MA",
    focus:
      "Keto meal prep, bakery, and therapeutic-ratio meals; Thursday–Saturday pickup and delivery across Central Massachusetts towns (not delivering to Boston yet).",
    href: "https://www.dadsketo.com/",
    hrefLabel: "dadsketo.com",
  },
  {
    id: "bkc-coaching",
    name: "Boston Keto Community Coaching",
    role: "Metabolic therapy health coaching",
    category: "Coaches",
    location: "Greater Boston / Online",
    focus:
      "1:1 non-clinical ketogenic and metabolic therapy coaching with Chris James for Greater Boston and online. Educational and lifestyle support that pairs alongside a person’s own clinician.",
    href: "/coaching",
    hrefLabel: "Request a coaching intro call",
  },
];
