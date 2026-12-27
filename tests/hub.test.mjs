import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { communityEvents, eventMatchesFormat } from "../lib/events.ts";
import { directoryListings } from "../lib/directory.ts";
import { buildEventIcs, toIcsUtc } from "../lib/ics.ts";
import { directorySubmissionSchema, eventSubmissionSchema } from "../lib/submissions.ts";
import { mapCommunityApply } from "../lib/apply.ts";

test("seeded events include the verified public listings", () => {
  const titles = communityEvents.map((event) => event.title);
  assert.ok(titles.includes("Keto Troubleshooting Panel"));
  assert.ok(titles.includes("Monthly “Watering Hole” Community Gathering"));
  assert.ok(titles.includes("Family & Friends Support Group"));
  assert.equal(communityEvents.filter((event) => event.host === "Accord").length, 3);
  assert.ok(communityEvents.some((event) => event.host === "MH²"));
  assert.ok(communityEvents.some((event) => event.host === "Boston Keto Community"));
  assert.ok(titles.includes("Symposium for Metabolic Health — San Antonio 2027"));
  assert.ok(titles.includes("Symposium for Metabolic Health — San Diego 2027"));
  assert.ok(titles.includes("Mental Health and Metabolic Health 2027"));
  assert.ok(communityEvents.find((event) => event.id === "lowcarbusa-san-antonio-2027")?.start);
  assert.ok(communityEvents.find((event) => event.id === "lowcarbusa-san-diego-2027")?.start);
  assert.equal(communityEvents.find((event) => event.id === "mclean-mental-metabolic-2027")?.start, undefined);
});

test("event format filter treats hybrid as both in-person and online", () => {
  const hybrid = communityEvents.find((event) => event.format === "Hybrid");
  assert.ok(hybrid);
  assert.equal(eventMatchesFormat(hybrid, "Online"), true);
  assert.equal(eventMatchesFormat(hybrid, "In-person"), true);
});

test("directory seeds only the requested public listings", () => {
  assert.deepEqual(
    directoryListings.map((listing) => listing.id),
    [
      "mh2",
      "accord",
      "advanced-ketogenic-therapies",
      "metabolic-collective",
      "metabolic-mind",
      "dads-keto-kitchen",
      "bkc-coaching",
    ],
  );
  assert.equal(directoryListings.find((listing) => listing.id === "dads-keto-kitchen")?.category, "Meal Providers");
  assert.equal(directoryListings.find((listing) => listing.id === "advanced-ketogenic-therapies")?.category, "Dietitians");
});

test("homepage Boston photo is bundled locally", () => {
  const photo = readFileSync(new URL("../public/images/boston-common-fall.jpg", import.meta.url));
  assert.ok(photo.length > 20_000);
  assert.equal(photo[0], 0xff);
  assert.equal(photo[1], 0xd8);
});

test("dated events can be exported as ICS", () => {
  const event = communityEvents.find((item) => item.id === "mc-keto-troubleshooting-2027-01-21");
  assert.ok(event?.start);
  const ics = buildEventIcs(event, new Date("2026-12-25T00:00:00Z"));
  assert.match(ics, /BEGIN:VCALENDAR/);
  assert.match(ics, /SUMMARY:Keto Troubleshooting Panel/);
  assert.match(ics, /DTSTART:20270121T210000Z/);
  assert.equal(toIcsUtc("2027-02-18T14:00:00-05:00"), "20270218T190000Z");
});

test("event and directory submissions validate cleanly", () => {
  const event = eventSubmissionSchema.safeParse({
    name: "Alex",
    email: "Alex@Example.com",
    title: "Community meetup",
    host: "Boston Keto Community",
    format: "In-person",
    location: "Boston, MA",
    details: "A public meetup.",
    consent: true,
  });
  assert.equal(event.success, true);
  if (event.success) assert.equal(event.data.email, "alex@example.com");

  const listing = directorySubmissionSchema.safeParse({
    name: "Alex",
    email: "alex@example.com",
    listingName: "Example Kitchen",
    kind: "meal",
    category: "Meal Providers",
    location: "Worcester, MA",
    focus: "Keto meal prep",
    consent: true,
  });
  assert.equal(listing.success, true);

  const rejected = eventSubmissionSchema.safeParse({
    name: "Alex",
    email: "not-an-email",
    title: "Nope",
    host: "Host",
    format: "Online",
    location: "Online",
    details: "Details",
    consent: true,
  });
  assert.equal(rejected.success, false);
});

test("community apply maps onto existing application columns", () => {
  const mapped = mapCommunityApply({
    role: "Chef / meal provider",
    participation: ["Ketogenic meals from local partners", "Community events and dinners"],
    reason: "I cook and would like to help.",
  });
  assert.equal(mapped.interest, "Chef or collaborator");
  assert.equal(mapped.dinners, "Yes");
  assert.equal(mapped.meals, "Not sure");
  assert.match(mapped.reason, /Participation:/);
});

test("public pages omit pricing and sliding-scale copy", () => {
  const files = [
    "../app/page.tsx",
    "../app/meals/page.tsx",
    "../app/layout.tsx",
    "../components/apply-form.tsx",
    "../components/newsletter-signup.tsx",
    "../lib/apply.ts",
    "../app/coaching/page.tsx",
    "../components/coaching-form.tsx",
  ];
  for (const file of files) {
    const text = readFileSync(new URL(file, import.meta.url), "utf8");
    assert.doesNotMatch(text, /sliding-scale|Under \$20|meal pricing|lifetime membership|founding member/i);
  }
});

test("coaching is linked from navigation and the directory", () => {
  const site = readFileSync(new URL("../lib/site.ts", import.meta.url), "utf8");
  const directory = readFileSync(new URL("../lib/directory.ts", import.meta.url), "utf8");
  assert.match(site, /href: "\/coaching"/);
  assert.match(directory, /href: "\/coaching"/);
});

test("sitemap lists the new hub routes", () => {
  const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  for (const path of ["/", "/events", "/directory", "/meals", "/coaching"]) {
    assert.match(sitemap, new RegExp(`boston-keto-community\\.cjd15\\.chatgpt\\.site${path === "/" ? "/" : path}`));
  }
});
