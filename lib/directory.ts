export type DirectoryListing = {
  id: string;
  name: string;
  category: "Clinicians" | "Community & Education";
  location: string;
  focus: string;
  href: string;
  hrefLabel: string;
};

export const clinicianListings: DirectoryListing[] = [
  {
    id: "mh2",
    name: "MH² (MH Squared)",
    category: "Clinicians",
    location: "Wellesley, MA",
    focus:
      "Founded by Dr. Christopher Palmer, offering ketogenic therapy, a 12-week Keto Collaborative, and health coaching.",
    href: "https://mh2.health/",
    hrefLabel: "mh2.health",
  },
  {
    id: "accord",
    name: "Accord",
    category: "Clinicians",
    location: "Arlington, MA",
    focus: "Residential metabolic psychiatry program affiliated with Ellenhorn.",
    href: "https://accordmh.com/",
    hrefLabel: "accordmh.com",
  },
  {
    id: "advanced-ketogenic-therapies",
    name: "Advanced Ketogenic Therapies",
    category: "Clinicians",
    location: "Online",
    focus:
      "Founded by Registered Dietitian Nutritionist Denise Potter, offering personalized one-on-one nutrition support for mental health, neurological, metabolic, and migraine care, plus clinician education.",
    href: "https://advancedketogenictherapies.com/",
    hrefLabel: "advancedketogenictherapies.com",
  },
];

export const communityListings: DirectoryListing[] = [
  {
    id: "metabolic-collective",
    name: "Metabolic Collective",
    category: "Community & Education",
    location: "Online / National 501(c)(3)",
    focus: "Grassroots peer support groups, volunteer opportunities, and community resources.",
    href: "https://metaboliccollective.org/",
    hrefLabel: "metaboliccollective.org",
  },
  {
    id: "metabolic-mind",
    name: "Metabolic Mind",
    category: "Community & Education",
    location: "Online / Nonprofit",
    focus:
      "Nonprofit initiative of Baszucki Group advancing metabolic psychiatry through research, free clinician education, lived-experience stories, and the free THINK+SMART framework.",
    href: "https://www.metabolicmind.org/",
    hrefLabel: "metabolicmind.org",
  },
];

export const directoryListings: DirectoryListing[] = [...clinicianListings, ...communityListings];

export type BookListing = {
  id: string;
  title: string;
  author: string;
  summary: string;
  href: string;
};

export const bookList: BookListing[] = [
  {
    id: "brain-energy",
    title: "Brain Energy",
    author: "Dr. Christopher M. Palmer, MD",
    summary: "A metabolic theory of mental illness, connecting brain health with metabolism.",
    href: "https://www.brainenergy.com/",
  },
  {
    id: "change-your-diet",
    title: "Change Your Diet, Change Your Mind",
    author: "Dr. Georgia Ede, MD",
    summary: "A psychiatrist’s guide to the science and practice of nutritional ketosis for mental health.",
    href: "https://www.diagnosisdiet.com/change-your-diet-change-your-mind",
  },
  {
    id: "end-your-carb-confusion",
    title: "End Your Carb Confusion",
    author: "Dr. Eric C. Westman, MD & Amy Berger",
    summary: "A practical guide to customizing carbohydrate intake for ketogenic and low-carb living.",
    href: "https://www.goodreads.com/book/show/54335228-end-your-carb-confusion",
  },
  {
    id: "keto-for-migraine",
    title: "Keto for Migraine: Keys to the Ketogenic Diet for Migraine Sufferers",
    author: "Dr. Josh Turknett, MD",
    summary: "A neurologist’s guide to using the ketogenic diet in migraine care.",
    href: "https://www.goodreads.com/book/show/50271380-keto-for-migraine",
  },
  {
    id: "fighting-the-migraine-epidemic",
    title: "Fighting the Migraine Epidemic",
    author: "Angela A. Stanton, PhD",
    summary: "A look at preventing and treating migraines through diet, salt, and hydration.",
    href: "https://migraine-book.com/",
  },
];
