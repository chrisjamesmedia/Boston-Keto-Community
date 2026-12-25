import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { communityEvents, eventMatchesFormat } from "../lib/events.ts";
import { directoryListings } from "../lib/directory.ts";
import { buildEventIcs, toIcsUtc } from "../lib/ics.ts";
import { directorySubmissionSchema, eventSubmissionSchema } from "../lib/submissions.ts";

test("seeded events include the verified public listings", () => {
  const titles = communityEvents.map((event) => event.title);
  assert.ok(titles.includes("Keto Troubleshooting Panel"));
  assert.ok(titles.includes("Monthly “Watering Hole” Community Gathering"));
  assert.ok(titles.includes("Family & Friends Support Group"));
  assert.equal(communityEvents.filter((event) => event.host === "Accord").length, 3);
  assert.ok(communityEvents.some((event) => event.host === "MH²"));
  assert.ok(communityEvents.some((event) => event.host === "Boston Keto Community"));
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
    ["mh2", "accord", "metabolic-collective", "bkc-coaching"],
  );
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
    category: "Meal provider",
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

test("sitemap lists the new hub routes", () => {
  const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  for (const path of ["/", "/events", "/directory", "/meals"]) {
    assert.match(sitemap, new RegExp(`boston-keto-community\\.cjd15\\.chatgpt\\.site${path === "/" ? "/" : path}`));
  }
});
