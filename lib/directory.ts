export const directoryCategories = [
  "Clinicians",
  "Dietitians",
  "Coaches",
  "Community Resources",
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
    name: "MH² (Metabolic & Mental Health)",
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
    focus:
      "Residential metabolic psychiatry program affiliated with Ellenhorn.",
    href: "https://accordmh.com/",
    hrefLabel: "accordmh.com",
  },
  {
    id: "metabolic-collective",
    name: "Metabolic Collective",
    role: "Nonprofit peer community",
    category: "Community Resources",
    location: "Online / National 501(c)(3)",
    focus:
      "Grassroots peer support groups, volunteer opportunities, and community resources.",
    href: "https://metaboliccollective.org/",
    hrefLabel: "metaboliccollective.org",
  },
  {
    id: "bkc-coaching",
    name: "Boston Keto Community Coaching",
    role: "Metabolic therapy health coaching",
    category: "Coaches",
    location: "Greater Boston / Online",
    focus:
      "Optional non-clinical coaching connected to the Boston Keto Community. Reach out through the existing contact flow.",
    href: "/#contact",
    hrefLabel: "Contact Chris",
  },
];
