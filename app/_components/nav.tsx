"use client";

import { useEffect, useState } from "react";

export default function Nav({ phone, phoneTel }: { phone: string; phoneTel: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "#reviews", label: "Reviews" },
    { href: "#services", label: "Services" },
    { href: "#process", label: "Process" },
    { href: "#crew", label: "Crew" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <>
      <nav className="fixed left-0 right-0 top-0 z-50 mt-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10">
          <a href="#top" className="font-display text-xl font-normal italic text-ink">
            <span className="tracking-tight">Martinez</span>{" "}
            <span className="not-italic font-sans font-normal text-xs uppercase tracking-[0.22em] text-ink-mute">
              &middot; Plumbing
            </span>
          </a>
          <div className="hidden items-center gap-1 rounded-full border border-hairline bg-paper/80 px-2 py-1.5 backdrop-blur-lg md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-3 py-1.5 font-sans text-[12px] uppercase tracking-[0.16em] text-ink-mid transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href={`tel:${phoneTel}`}
            className="hidden items-center gap-2 rounded-full bg-deep pl-4 pr-1.5 py-1.5 font-mono text-[12px] font-medium text-paper hover:bg-bronze transition-colors tnum md:inline-flex"
          >
            <span>{phone}</span>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-paper text-deep">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H9M17 7v8" />
              </svg>
            </span>
          </a>
          <button
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-hairline-strong bg-paper text-ink md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 block h-[1.5px] w-4 bg-current transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${open ? "translate-y-[5px] rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 bottom-0 block h-[1.5px] w-4 bg-current transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${open ? "-translate-y-[6px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 bg-paper/95 backdrop-blur-2xl transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
      >
        <div className="flex h-full flex-col items-start justify-center gap-5 px-8">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`font-display text-4xl italic text-ink transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${phoneTel}`}
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-deep px-6 py-3 font-mono text-base font-medium text-paper tnum"
          >
            {phone}
          </a>
        </div>
      </div>
    </>
  );
}
