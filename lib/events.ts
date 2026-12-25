export const eventHosts = [
  "Metabolic Collective",
  "Accord",
  "MH²",
  "Boston Keto Community",
] as const;

export const eventFormats = ["In-person", "Online"] as const;

export type EventHost = (typeof eventHosts)[number];
export type EventFormat = (typeof eventFormats)[number];

export type CommunityEvent = {
  id: string;
  title: string;
  host: EventHost;
  format: EventFormat | "Hybrid";
  whenLabel: string;
  location: string;
  summary: string;
  href: string;
  hrefLabel: string;
  start?: string;
  end?: string;
  allDay?: boolean;
};

export const communityEvents: CommunityEvent[] = [
  {
    id: "mc-keto-troubleshooting-2027-01-21",
    title: "Keto Troubleshooting Panel",
    host: "Metabolic Collective",
    format: "Online",
    whenLabel: "Thursday, January 21, 2027 · 4:00–5:00 PM ET",
    location: "Online via Zoom",
    summary:
      "A free public panel on common ketogenic roadblocks, hosted by Metabolic Collective. Confirm registration details on the host page.",
    href: "https://metaboliccollective.org/groups-and-events/",
    hrefLabel: "Metabolic Collective events",
    start: "2027-01-21T16:00:00-05:00",
    end: "2027-01-21T17:00:00-05:00",
  },
  {
    id: "mc-watering-hole",
    title: "Monthly “Watering Hole” Community Gathering",
    host: "Metabolic Collective",
    format: "Online",
    whenLabel: "Recurring monthly · online",
    location: "Online",
    summary:
      "Metabolic Collective’s free monthly virtual gathering, with a guest speaker and live Q&A. Check the host page for the next date.",
    href: "https://metaboliccollective.org/groups-and-events/",
    hrefLabel: "Metabolic Collective events",
  },
  {
    id: "mc-family-friends",
    title: "Family & Friends Support Group",
    host: "Metabolic Collective",
    format: "Online",
    whenLabel: "Recurring biweekly · online",
    location: "Online",
    summary:
      "A facilitator-led support group for people supporting a loved one. Preregistration is required on the host page.",
    href: "https://metaboliccollective.org/groups-and-events/",
    hrefLabel: "Metabolic Collective events",
  },
  {
    id: "accord-community-2027-02-18",
    title: "Accord Metabolic Community",
    host: "Accord",
    format: "Online",
    whenLabel: "Thursday, February 18, 2027 · 2:00 PM ET",
    location: "Online via Zoom",
    summary:
      "A quarterly virtual meeting for providers interested in metabolic approaches to mental health.",
    href: "https://accordmh.com/events/",
    hrefLabel: "Accord events",
    start: "2027-02-18T14:00:00-05:00",
    end: "2027-02-18T15:00:00-05:00",
  },
  {
    id: "accord-community-2027-05-20",
    title: "Accord Metabolic Community",
    host: "Accord",
    format: "Online",
    whenLabel: "Thursday, May 20, 2027 · 2:00 PM ET",
    location: "Online via Zoom",
    summary:
      "A quarterly virtual meeting for providers interested in metabolic approaches to mental health.",
    href: "https://accordmh.com/events/",
    hrefLabel: "Accord events",
    start: "2027-05-20T14:00:00-04:00",
    end: "2027-05-20T15:00:00-04:00",
  },
  {
    id: "accord-community-2027-08-19",
    title: "Accord Metabolic Community",
    host: "Accord",
    format: "Online",
    whenLabel: "Thursday, August 19, 2027 · 2:00 PM ET",
    location: "Online via Zoom",
    summary:
      "A quarterly virtual meeting for providers interested in metabolic approaches to mental health.",
    href: "https://accordmh.com/events/",
    hrefLabel: "Accord events",
    start: "2027-08-19T14:00:00-04:00",
    end: "2027-08-19T15:00:00-04:00",
  },
  {
    id: "mh2-keto-collaborative",
    title: "12-Week Keto Collaborative",
    host: "MH²",
    format: "Hybrid",
    whenLabel: "Program details on the MH² site · Wellesley, MA / online",
    location: "Wellesley, MA / online",
    summary:
      "MH² offers clinically supervised ketogenic services in Wellesley, including structured support that can be arranged in person or remotely. Confirm current program names, eligibility, and dates with MH².",
    href: "https://mh2.health/",
    hrefLabel: "MH² website",
  },
  {
    id: "bkc-community-dinners",
    title: "Curated BKC Community Dinners & Meetups",
    host: "Boston Keto Community",
    format: "In-person",
    whenLabel: "Periodic in-person Boston gatherings",
    location: "Greater Boston",
    summary:
      "Optional local dinners and meetups for people practicing ketogenic diets and metabolic therapies. Express interest through the contact or apply flow; dates are shared as gatherings are planned.",
    href: "/#apply",
    hrefLabel: "Express interest",
  },
];

export function upcomingPreviewEvents(limit = 3) {
  const dated = communityEvents.filter((event) => event.start);
  const rest = communityEvents.filter((event) => !event.start);
  return [...dated, ...rest].slice(0, limit);
}

export function eventMatchesFormat(event: CommunityEvent, format: EventFormat | "All") {
  if (format === "All") return true;
  if (format === "Online") return event.format === "Online" || event.format === "Hybrid";
  return event.format === "In-person" || event.format === "Hybrid";
}
