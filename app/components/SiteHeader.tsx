"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";

const navigation = [
  ["Home", "/"],
  ["Projects", "/projects"],
  ["Blog", "/posts"],
  ["Photos", "/photos"],
  ["Use", "/use"],
] as const;

const signaturePath =
  "M8 36C13 27 18 12 22 4C21 14 18 28 15 37C23 26 33 14 43 7C36 17 27 25 18 29C27 28 34 33 41 36C46 38 50 31 53 24C51 30 52 34 56 34C61 34 64 27 67 25C62 24 59 28 60 31C61 35 67 35 72 31C76 28 77 24 80 24C77 29 77 34 81 34C85 34 87 26 92 25C96 24 98 28 95 31C92 35 88 34 89 30C90 26 95 25 99 28C102 31 102 34 106 34C110 34 112 27 115 24C113 29 113 34 117 34C121 34 124 25 129 25C133 25 134 29 132 32C131 35 136 35 141 31C145 28 150 27 154 29";

export function SiteHeader() {
  const pathname = usePathname() || "/";

  return (
    <header className="site-header">
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-1.5 sm:py-2 grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_1fr] items-center gap-y-2 gap-x-2 sm:gap-x-3">
        <Link
          className="signature col-start-1 row-start-1 justify-self-start"
          href="/"
          aria-label="Kieran Wang 首页"
        >
          <svg viewBox="0 0 160 42" role="img" aria-labelledby="signature-title">
            <title id="signature-title">Kieran Wang signature</title>
            <mask
              id="signature-mask"
              maskUnits="userSpaceOnUse"
              x="2"
              y="2"
              width="156"
              height="38"
              style={{ maskType: "alpha" }}
            >
              <path className="signature-ink" d={signaturePath} />
            </mask>
            <g mask="url(#signature-mask)">
              <path className="signature-guide" pathLength="1" d={signaturePath} />
            </g>
          </svg>
        </Link>

        <nav
          className="liquid-glass no-scrollbar col-span-2 row-start-2 justify-self-center sm:col-span-1 sm:col-start-2 sm:row-start-1 rounded-full p-1 flex items-center gap-0.5 overflow-x-auto max-w-full"
          aria-label="主导航"
        >
          {navigation.map(([label, href]) => {
            const active =
              href === "/"
                ? pathname === "/"
                : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`nav-pill-link px-2.5 sm:px-3.5 py-1.5 rounded-full text-[12.5px] sm:text-[13px] font-medium whitespace-nowrap${
                  active ? " nav-pill-active" : ""
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="col-start-2 row-start-1 sm:col-start-3 justify-self-end">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
