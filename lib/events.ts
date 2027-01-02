export const eventHosts = [
  "Metabolic Collective",
  "Accord",
  "MH²",
  "Boston Keto Community",
  "LowCarbUSA",
  "McLean Hospital",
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
      "January’s Watering Hole session: a free public panel on common ketogenic roadblocks, hosted by Metabolic Collective. Confirm registration details on the host page.",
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
      "Metabolic Collective’s free monthly virtual gathering, with a guest speaker and live Q&A. January 2027 is listed separately as the Keto Troubleshooting Panel. Check the host page for later dates.",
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
    href: "https://mh2.health/ketocollaborativegroup/",
    hrefLabel: "MH² Keto Collaborative",
  },
  {
    id: "bkc-community-dinners",
    title: "Curated BKC Community Dinners & Meetups",
    host: "Boston Keto Community",
    format: "In-person",
    whenLabel: "Periodic in-person Boston gatherings",
    location: "Greater Boston",
    summary:
      "Optional local dinners and meetups for people practicing ketogenic diets and metabolic therapies. Join Boston Keto Community for the newsletter and to hear when we launch the WhatsApp group and Luma meetup calendar, once we reach a critical mass of Greater Boston members.",
    href: "/#join",
    hrefLabel: "Join to get invites",
  },
  {
    id: "lowcarbusa-san-antonio-2027",
    title: "Symposium for Metabolic Health — San Antonio 2027",
    host: "LowCarbUSA",
    format: "Hybrid",
    whenLabel: "Friday, January 29 – Sunday, January 31, 2027",
    location: "Online livestream and in-person in San Antonio",
    summary:
      "Covers ketogenic and metabolic therapies for mental health, neurological, and cardiometabolic conditions. Livestream access is available.",
    href: "https://www.lowcarbusa.org/san-antonio-2027/",
    hrefLabel: "San Antonio 2027 symposium",
    start: "2027-01-29T00:00:00-05:00",
    end: "2027-01-31T23:59:00-05:00",
  },
  {
    id: "lowcarbusa-san-diego-2027",
    title: "Symposium for Metabolic Health — San Diego 2027",
    host: "LowCarbUSA",
    format: "Hybrid",
    whenLabel: "Thursday, August 12 – Sunday, August 15, 2027",
    location: "Online livestream and in-person in San Diego",
    summary: "Four-day metabolic health conference with livestream access.",
    href: "https://www.lowcarbusa.org/san-diego-2027-registration/",
    hrefLabel: "San Diego 2027 registration",
    start: "2027-08-12T00:00:00-04:00",
    end: "2027-08-15T23:59:00-04:00",
  },
  {
    id: "mclean-mental-metabolic-2027",
    title: "Mental Health and Metabolic Health 2027",
    host: "McLean Hospital",
    format: "Online",
    whenLabel: "Fall 2027 · dates TBA",
    location: "Live online",
    summary:
      "Harvard Medical School / McLean Hospital online conference from the Metabolic and Mental Health Program. Check the host page for dates when they are announced.",
    href: "https://palmermetabolicresearch.mclean.harvard.edu/gr-lectures/",
    hrefLabel: "McLean educational opportunities",
  },
];

export function sortCommunityEvents(events: CommunityEvent[] = communityEvents) {
  const dated = events
    .filter((event) => event.start)
    .slice()
    .sort((a, b) => Date.parse(a.start || "") - Date.parse(b.start || ""));
  const rest = events.filter((event) => !event.start);
  return [...dated, ...rest];
}

export function upcomingPreviewEvents(limit = 3) {
  return sortCommunityEvents().slice(0, limit);
}

export function eventMatchesFormat(event: CommunityEvent, format: EventFormat | "All") {
  if (format === "All") return true;
  if (format === "Online") return event.format === "Online" || event.format === "Hybrid";
  return event.format === "In-person" || event.format === "Hybrid";
}
