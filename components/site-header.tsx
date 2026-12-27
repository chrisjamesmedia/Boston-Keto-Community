"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <a href="/" className="brand" onClick={() => setOpen(false)}>
        Boston Keto Community
      </a>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-nav" className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        {navItems.map((item) => {
          const current = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={current ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          );
        })}
        <a href="/#email-list" onClick={() => setOpen(false)}>
          Email list
        </a>
        <a className="button small nav-cta" href="/#apply" onClick={() => setOpen(false)}>
          Apply to join
        </a>
      </nav>
    </header>
  );
}
