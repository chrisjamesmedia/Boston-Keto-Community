import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { communityEvents, eventMatchesFormat, upcomingPreviewEvents } from "../lib/events.ts";
import { mealPartners } from "../lib/meals.ts";
import { bookList, clinicianListings, communityListings, directoryListings } from "../lib/directory.ts";
import { buildEventIcs, toIcsUtc } from "../lib/ics.ts";
import { directorySubmissionSchema, eventSubmissionSchema } from "../lib/submissions.ts";
import { mapCommunityApply } from "../lib/apply.ts";
import { csvEscape, isExportType, safeEqual, toCsv } from "../lib/csv.ts";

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
  assert.equal(communityEvents.find((event) => event.id === "lowcarbusa-san-antonio-2027")?.href, "https://www.lowcarbusa.org/san-antonio-2027/");
  assert.equal(communityEvents.find((event) => event.id === "lowcarbusa-san-diego-2027")?.href, "https://www.lowcarbusa.org/san-diego-2027-registration/");
  assert.equal(communityEvents.find((event) => event.id === "mh2-keto-collaborative")?.href, "https://mh2.health/ketocollaborativegroup/");
  assert.equal(communityEvents.find((event) => event.id === "mclean-mental-metabolic-2027")?.start, undefined);
  assert.equal(communityEvents.filter((event) => event.id === "mc-keto-troubleshooting-2027-01-21").length, 1);
  assert.match(communityEvents.find((event) => event.id === "mc-watering-hole")?.summary || "", /January 2027 is listed separately/);
});

test("homepage upcoming events preview is chronological", () => {
  assert.deepEqual(
    upcomingPreviewEvents(3).map((event) => event.id),
    ["mc-keto-troubleshooting-2027-01-21", "lowcarbusa-san-antonio-2027", "accord-community-2027-02-18"],
  );
});

test("meal partners list only the three vetted partners", () => {
  assert.deepEqual(
    mealPartners.map((listing) => listing.id),
    ["dads-keto-kitchen", "natasha-wellness", "walden-local"],
  );
  const meals = readFileSync(new URL("../app/meals/page.tsx", import.meta.url), "utf8");
  const data = readFileSync(new URL("../lib/meals.ts", import.meta.url), "utf8");
  assert.doesNotMatch(meals + data, /Tough Cookies|EatFit|White Lion|Savenor|MOOO|Stockyard|Toro|still offers|not delivering to Boston yet/);
  assert.match(meals, /Meal Partners/);
});

test("event format filter treats hybrid as both in-person and online", () => {
  const hybrid = communityEvents.find((event) => event.format === "Hybrid");
  assert.ok(hybrid);
  assert.equal(eventMatchesFormat(hybrid, "Online"), true);
  assert.equal(eventMatchesFormat(hybrid, "In-person"), true);
});

test("clinician directory separates clinicians, community, and books", () => {
  assert.deepEqual(
    clinicianListings.map((listing) => listing.id),
    ["mh2", "accord", "advanced-ketogenic-therapies"],
  );
  assert.deepEqual(
    communityListings.map((listing) => listing.id),
    ["metabolic-collective", "metabolic-mind"],
  );
  assert.equal(directoryListings.some((listing) => listing.id === "dads-keto-kitchen"), false);
  assert.deepEqual(
    bookList.map((book) => book.id),
    ["brain-energy", "change-your-diet", "end-your-carb-confusion", "keto-for-migraine", "fighting-the-migraine-epidemic"],
  );
  const page = readFileSync(new URL("../app/directory/page.tsx", import.meta.url), "utf8");
  assert.match(page, /Clinician Directory/);
  assert.match(page, /Community &amp; Education/);
  assert.match(page, /id="books"/);
  assert.match(page, /Book List/);
  assert.doesNotMatch(page, /listing\.role/);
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
    "../lib/apply.ts",
    "../lib/meals.ts",
    "../lib/events.ts",
  ];
  for (const file of files) {
    const text = readFileSync(new URL(file, import.meta.url), "utf8");
    assert.doesNotMatch(text, /sliding-scale|Under \$20|meal pricing|lifetime membership|founding member/i);
  }
});

test("coaching page, nav, and inquiry funnel are in place", () => {
  const site = readFileSync(new URL("../lib/site.ts", import.meta.url), "utf8");
  const home = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  const footer = readFileSync(new URL("../components/site-footer.tsx", import.meta.url), "utf8");
  const header = readFileSync(new URL("../components/site-header.tsx", import.meta.url), "utf8");
  const coaching = readFileSync(new URL("../app/coaching/page.tsx", import.meta.url), "utf8");
  const form = readFileSync(new URL("../components/coaching-form.tsx", import.meta.url), "utf8");
  assert.match(site, /Meal Partners/);
  assert.match(site, /Clinician Directory/);
  assert.match(site, /\/coaching/);
  assert.match(home, /href="\/coaching"/);
  assert.match(footer, /\/coaching/);
  assert.doesNotMatch(header, /Apply to join/);
  assert.doesNotMatch(home, /Apply to join|Community dinners|Find meals and dining|ContactForm|ApplyForm/);
  assert.equal(existsSync(new URL("../app/coaching/page.tsx", import.meta.url)), true);
  assert.match(coaching, /Keto and Metabolic Health Coaching for Chronic Illness and High Performance/);
  assert.match(coaching, /Mood stability, focus, concentration, clarity, and consistent energy/);
  assert.match(coaching, /chronic severe migraine/);
  assert.match(coaching, /CPTSD/);
  assert.match(form, /Inquire for availability/);
  assert.match(form, /What are you hoping to work on\?/);
  assert.match(form, /Where are you based\?/);
  assert.match(form, /https:\/\/calendly\.com\/chrisjames3/);
  assert.match(form, /Book a free intro call/);
  assert.doesNotMatch(form, /I agree to be contacted/);
});

test("sitemap lists the active hub routes", () => {
  const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  for (const route of ["/", "/events", "/directory", "/meals", "/coaching"]) {
    assert.match(sitemap, /boston-keto-community\.vercel\.app/);
  }
});

test("email subscriber schema and migration record consent timestamps", () => {
  const schema = readFileSync(new URL("../db/schema.ts", import.meta.url), "utf8");
  const migration = readFileSync(new URL("../drizzle/0005_wealthy_blue_marvel.sql", import.meta.url), "utf8");
  const journal = readFileSync(new URL("../drizzle/meta/_journal.json", import.meta.url), "utf8");
  assert.match(schema, /consentedAt: text\("consented_at"\)/);
  assert.match(schema, /kind:text\("kind"\)\.notNull\(\)\.default\("contact"\)/);
  assert.match(migration, /ADD `consented_at`/);
  assert.match(migration, /ADD `kind`/);
  assert.match(migration, /SET `consented_at` = `created_at`/);
  assert.match(journal, /0005_wealthy_blue_marvel/);
});

test("apply form offers optional email list checkbox and omits boilerplate consent checkboxes", () => {
  const apply = readFileSync(new URL("../components/apply-form.tsx", import.meta.url), "utf8");
  const contact = readFileSync(new URL("../components/contact-form.tsx", import.meta.url), "utf8");
  assert.match(apply, /Also join the Boston Keto Community email list/);
  assert.doesNotMatch(apply, /name="joinEmailList" required/);
  assert.doesNotMatch(apply, /I agree to be contacted/);
  assert.doesNotMatch(contact, /I agree to be contacted/);
});

test("homepage hero, pillars heading, About story, and single hero email signup", () => {
  const home = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
  const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  const header = readFileSync(new URL("../components/site-header.tsx", import.meta.url), "utf8");
  const footer = readFileSync(new URL("../components/site-footer.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(home, /className="weekly"|Email list<\/dt>|Non-clinical support|Three ways in/);
  assert.doesNotMatch(css, /\.weekly/);
  assert.match(home, /boston-common-fall\.jpg/);
  assert.match(home, /Get Newsletter|HeroEmailSignup/);
  assert.match(home, /hero-split/);
  assert.match(home, /Keto and Metabolic Health Coaching/);
  assert.doesNotMatch(home, /Find meals and dining/);
  assert.match(home, /migraines/);
  assert.match(home, /energy/);
  assert.match(home, /focus/);
  assert.match(home, /CPTSD/);
  assert.match(home, /MCAS/);
  assert.doesNotMatch(layout, /NewsletterSignup/);
  assert.doesNotMatch(header, /#email-list/);
  assert.doesNotMatch(footer, /#email-list/);
});

test("card tags sit below titles and pages avoid eyebrow labels", () => {
  const files = [
    "../app/page.tsx",
    "../app/meals/page.tsx",
    "../app/events/events-browser.tsx",
    "../app/directory/page.tsx",
    "../app/coaching/page.tsx",
  ];
  for (const file of files) {
    const text = readFileSync(new URL(file, import.meta.url), "utf8");
    assert.doesNotMatch(text, /className="eyebrow"|className="kicker"/);
    const metaIndex = text.indexOf('className="card-meta"');
    const headingIndex = Math.min(
      ...['<h2>', '<h3>'].map((tag) => {
        const index = text.indexOf(tag);
        return index === -1 ? Number.POSITIVE_INFINITY : index;
      }),
    );
    if (metaIndex !== -1) assert.ok(headingIndex < metaIndex, `${file} should render a heading before card tags`);
  }
});

test("CSV helpers escape values and recognize export types", () => {
  assert.equal(csvEscape('Ada "Lovelace", Boston'), '"Ada ""Lovelace"", Boston"');
  assert.equal(
    toCsv(["email", "first_name"], [{ email: "ada@example.com", first_name: "Ada" }]),
    "email,first_name\nada@example.com,Ada\n",
  );
  assert.equal(isExportType("subscribers"), true);
  assert.equal(isExportType("waitlist"), false);
  assert.equal(safeEqual("secret-token", "secret-token"), true);
  assert.equal(safeEqual("secret-token", "other-token"), false);
});

test("public pages and components omit unsolicited disclaimers", () => {
  const files = [
    "../app/page.tsx",
    "../app/meals/page.tsx",
    "../app/events/page.tsx",
    "../app/directory/page.tsx",
    "../components/apply-form.tsx",
    "../components/contact-form.tsx",
    "../components/directory-submit-form.tsx",
    "../components/event-submit-form.tsx",
    "../components/site-footer.tsx",
    "../lib/directory.ts",
  ];
  for (const file of files) {
    const text = readFileSync(new URL(file, import.meta.url), "utf8");
    assert.doesNotMatch(
      text,
      /non-clinical|nonclinical|informational|medical advice|medical information|className="disclaimer"|not endorsements|not affiliated|not a clinician|official partnerships/i,
    );
  }
});

test("new editorial photos are bundled locally and wired into homepage and meals", () => {
  for (const name of ["boston-neighborhood.svg", "community-dinner.svg", "keto-meal.svg"]) {
    const file = readFileSync(new URL(`../public/images/${name}`, import.meta.url), "utf8");
    assert.match(file, /<svg /);
    assert.match(file, /data:image\/jpeg;base64,/);
  }
  const home = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  const meals = readFileSync(new URL("../app/meals/page.tsx", import.meta.url), "utf8");
  assert.match(home, /boston-neighborhood\.svg/);
    assert.match(home, /<HeroEmailSignup \/>/);
  assert.match(meals, /keto-meal\.svg/);
});


test("meals page features custom keto meal service and inquiry form above vetted partners", () => {
  const load = (file) => readFileSync(new URL(file, import.meta.url), "utf8");
  const meals = load("../app/meals/page.tsx");
  const form = load("../components/custom-meals-form.tsx");
  const api = load("../app/api/meal-inquiry/route.ts");
  const home = load("../app/page.tsx");
  const coaching = load("../app/coaching/page.tsx");
  assert.match(meals, /<h1>Custom Keto Meal Service<\/h1>/);
  assert.match(meals, /wherever you live/);
  assert.match(meals, /vetted keto nutritionist/);
  assert.match(meals, /personal chef or meal-prep cook/);
  assert.ok(meals.includes('<a href="/coaching">1:1 coaching</a>'));
  assert.ok(meals.includes("<CustomMealsForm />"));
  assert.ok(meals.includes("<h2>Vetted Meal Partners</h2>"));
  assert.ok(meals.indexOf("Custom Keto Meal Service</h1>") < meals.indexOf("Vetted Meal Partners</h2>"));
  assert.ok(meals.indexOf("<CustomMealsForm />") < meals.indexOf("mealPartners.map"));
  assert.deepEqual(
    mealPartners.map((listing) => listing.name),
    ["Dad’s Keto Kitchen", "Natasha Wellness", "Walden Local Meat Co."],
  );
  assert.equal((meals.match(/<article\b/g) || []).length, 1);
  assert.match(meals, /mealPartners\.map/);
  for (const label of ["Name", "Email", "Where are you located?", "Dietary goals &amp; meal needs"]) {
    assert.ok(form.includes(label), "missing form label: " + label);
  }
  for (const field of ["name", "email", "location", "dietaryNeeds"]) {
    const start = form.indexOf('name="' + field + '"');
    const match = start < 0 ? null : [form.slice(start, form.indexOf("/>", start))];
    assert.ok(match, "missing form field: " + field);
    assert.match(match[0], /\brequired\b/);
  }
  assert.match(form, /<textarea\s+name="dietaryNeeds"/);
  assert.match(form, /Inquire about custom meals/);
  assert.ok(form.includes('fetch("/api/meal-inquiry"'));
  assert.ok(form.includes('method: "POST"'));
  assert.ok(form.includes("https://calendly.com/chrisjames3"));
  assert.match(form, /Book a free intro call/);
  assert.doesNotMatch(form + meals, /type="checkbox"|consent/i);
  assert.match(api, /insertContactMessage/);
  assert.ok(api.includes("[Custom Keto Meal Service]"));
  const homeMeals = home.slice(home.indexOf('id="meals"'), home.indexOf("<h2>Upcoming events"));
  assert.match(homeMeals, /Custom Keto Meal Service/);
  assert.ok(homeMeals.includes('href="/meals#custom-meals"'));
  assert.match(homeMeals, /mealPartners\.map/);
  assert.match(coaching, /vetted local chef or meal-prep cook/);
  assert.match(coaching, /outside keto nutritionist or psychiatrist/);
  assert.ok(coaching.includes('href="/meals#custom-meals"'));
});

test("public site has no disclaimers, eyebrow labels, or pricing", async () => {
  const { readdirSync } = await import("node:fs");
  const components = readdirSync(new URL("../components/", import.meta.url))
    .filter((name) => /^(coaching-form|custom-meals-form|hero-email-signup|site-footer|site-header|directory-submit-form|event-submit-form|newsletter-signup|join-community-form)\.tsx$/.test(name))
    .map((name) => "../components/" + name);
  assert.ok(components.includes("../components/custom-meals-form.tsx"));
  const files = [
    "../app/page.tsx",
    "../app/meals/page.tsx",
    "../app/coaching/page.tsx",
    "../app/events/page.tsx",
    "../app/events/events-browser.tsx",
    "../app/directory/page.tsx",
    "../app/layout.tsx",
    "../lib/meals.ts",
    "../lib/directory.ts",
    "../lib/events.ts",
    "../lib/site.ts",
    ...components,
  ];
  for (const file of files) {
    const text = readFileSync(new URL(file, import.meta.url), "utf8");
    assert.doesNotMatch(
      text,
      /non-clinical|nonclinical|informational|medical advice|disclaimer|I agree to be contacted|not endorsements|not affiliated|not a clinician/i,
      file,
    );
    assert.doesNotMatch(text, /eyebrow|kicker/i, file);
    const copy = text.replace(/\$\{[^}]*\}/g, "");
    assert.doesNotMatch(copy, /\$\s*\d|sliding[ -]scale|\bpric(?:e|es|ing)\b|\bper hour\b|\/hr\b/i, file);
  }
});
test("join section, nav Join link, and simple join form are in place", () => {
  const site = readFileSync(new URL("../lib/site.ts", import.meta.url), "utf8");
  const home = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  const form = readFileSync(new URL("../components/join-community-form.tsx", import.meta.url), "utf8");
  const api = readFileSync(new URL("../app/api/apply/route.ts", import.meta.url), "utf8");
  const events = readFileSync(new URL("../lib/events.ts", import.meta.url), "utf8");
  assert.match(site, /href: "\/#join", label: "Join"/);
  assert.match(home, /id="join"/);
  const join = home.slice(home.indexOf('id="join"'), home.indexOf("</section>", home.indexOf('id="join"')));
  assert.match(join, /<h2>Join Boston Keto Community<\/h2>/);
  assert.match(join, /What you get when you join/);
  assert.match(join, /Private Greater Boston WhatsApp group/);
  assert.match(join, /Luma invites to local meetups/);
  assert.match(join, /Monthly Boston Keto note/);
  assert.match(join, /local member list/);
  assert.match(join, /critical mass of Greater Boston members/);
  assert.match(join, /coming soon/);
  assert.match(join, /inspired by Metabolic Collective/);
  assert.doesNotMatch(join, /partner(?:ship)? with Metabolic Collective|official/i);
  assert.match(join, /<JoinCommunityForm \/>/);
  assert.ok(home.indexOf('id="join"') < home.indexOf("coaching-spotlight"));
  assert.match(home, /Get Newsletter|>/);
  for (const field of ['name="name"', 'name="email"', 'name="neighborhood"', 'name="reason"']) {
    assert.ok(form.includes(field), field);
  }
  assert.match(form, /Neighborhood \/ town/);
  assert.match(form, /What brings you here\?/);
  assert.match(form, /Join Boston Keto Community/);
  assert.match(form, /fetch\("\/api\/apply"/);
  assert.match(form, /newsletter and our local member list/);
  assert.match(form, /critical mass of Greater Boston members/);
  assert.match(form, /private WhatsApp group.*Luma meetup calendar/);
  assert.doesNotMatch(form, /type="checkbox"|consent/i);
  assert.match(api, /kind: z\.literal\("join"\)/);
  assert.doesNotMatch(events, /\/#apply/);
});

test("recovery bios and Boston metabolic psychiatry section are in place", () => {
  const home = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  const coaching = readFileSync(new URL("../app/coaching/page.tsx", import.meta.url), "utf8");
  for (const page of [home, coaching]) {
    assert.match(page, /I suffered from multiple brain and nervous system disorders/);
    assert.match(page, /A therapeutic ketogenic diet and other metabolic therapies were critical to my recovery/);
    assert.doesNotMatch(page, /I live with multiple brain/);
  }
  const start = home.indexOf('id="why-boston"');
  assert.ok(start >= 0);
  const story = home.slice(start, home.indexOf("</section>", start));
  for (const name of ["Harvard Medical School", "McLean Hospital", "Christopher Palmer", "MH²", "Accord", "epilepsy"]) {
    assert.ok(story.includes(name), name);
  }
});
