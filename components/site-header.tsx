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
          const isJoin = item.href === "/#join";
          const current = !isJoin && (pathname === item.href || pathname.startsWith(item.href + "/"));
          return (
            <a
              key={item.href}
              href={item.href}
              className={isJoin ? "nav-cta" : undefined}
              aria-current={current ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
