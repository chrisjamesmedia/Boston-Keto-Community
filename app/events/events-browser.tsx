"use client";

import { useMemo, useState } from "react";
import {
  communityEvents,
  eventFormats,
  eventHosts,
  eventMatchesFormat,
  sortCommunityEvents,
  type EventFormat,
  type EventHost,
} from "@/lib/events";
import { downloadEventIcs, eventHasCalendarDate } from "@/lib/ics";

export function EventsBrowser() {
  const [host, setHost] = useState<EventHost | "All">("All");
  const [format, setFormat] = useState<EventFormat | "All">("All");

  const events = useMemo(
    () =>
      sortCommunityEvents(
        communityEvents.filter((event) => {
          const hostOk = host === "All" || event.host === host;
          return hostOk && eventMatchesFormat(event, format);
        }),
      ),
    [host, format],
  );

  return (
    <>
      <div className="filters" role="group" aria-label="Filter events">
        <label>
          Host
          <select value={host} onChange={(e) => setHost(e.target.value as EventHost | "All")}>
            <option>All</option>
            {eventHosts.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          Format
          <select value={format} onChange={(e) => setFormat(e.target.value as EventFormat | "All")}>
            <option>All</option>
            {eventFormats.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      {events.length === 0 ? (
        <p className="empty-state">No events match those filters.</p>
      ) : (
        <div className="card-list">
          {events.map((event) => (
            <article className="info-card" key={event.id}>
              <h2>{event.title}</h2>
              <div className="card-meta">
                <span className="pill">{event.host}</span>
                <span className="pill">{event.format === "Hybrid" ? "In-person / Online" : event.format}</span>
              </div>
              <p className="when">{event.whenLabel}</p>
              <p>{event.location}</p>
              <p>{event.summary}</p>
              <div className="card-actions">
                <a className="secondary" href={event.href} {...(event.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                  {event.hrefLabel}
                </a>
                {eventHasCalendarDate(event) ? (
                  <button className="button small" type="button" onClick={() => downloadEventIcs(event)}>
                    Add to Calendar
                  </button>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
