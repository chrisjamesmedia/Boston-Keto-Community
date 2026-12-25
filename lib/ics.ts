import type { CommunityEvent } from "./events";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function toIcsUtc(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    throw new Error("Invalid event date");
  }
  return (
    date.getUTCFullYear().toString() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    "T" +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    "Z"
  );
}

function escapeIcs(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function eventHasCalendarDate(event: CommunityEvent) {
  return Boolean(event.start);
}

export function buildEventIcs(event: CommunityEvent, now = new Date()) {
  if (!event.start) {
    throw new Error("This event does not have a calendar date.");
  }

  const stamp = toIcsUtc(now.toISOString());
  const start = toIcsUtc(event.start);
  const end = event.end ? toIcsUtc(event.end) : start;
  const description = [
    event.summary,
    `Host: ${event.host}`,
    `Details: ${event.href.startsWith("http") ? event.href : "https://boston-keto-community.cjd15.chatgpt.site" + event.href}`,
    "Confirm the latest time and registration on the host page.",
  ].join("\n");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Boston Keto Community//Events//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}@boston-keto-community`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcs(event.title)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    `LOCATION:${escapeIcs(event.location)}`,
    event.href.startsWith("http") ? `URL:${event.href}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ]
    .filter(Boolean)
    .join("\r\n");
}

export function downloadEventIcs(event: CommunityEvent) {
  const blob = new Blob([buildEventIcs(event)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
