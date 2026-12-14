"use client";

import Link from "next/link";
import { useState } from "react";
import { nav } from "@/data/site";

const openIcon = "M6,6 L18,18 M18,6 L6,18";
const closedIcon = "M4,8 L20,8 M4,16 L20,16";

// The menu button and dropdown list shown on phones.
export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-gold bg-paper text-ink"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-[22px] w-[22px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d={isOpen ? openIcon : closedIcon} />
        </svg>
      </button>

      {isOpen && (
        <ul
          id="mobile-menu"
          className="absolute inset-x-5 top-full origin-top animate-menu-in rounded-[28px_28px_28px_70px] border border-gold-pale bg-paper px-6 pb-5 pt-3 shadow-xl"
        >
          {nav.map((item) => (
            <li
              key={item.href}
              className="border-b border-sand-200 last:border-0"
            >
              <Link
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block py-3.5 font-display text-[26px] font-semibold text-ink no-underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
