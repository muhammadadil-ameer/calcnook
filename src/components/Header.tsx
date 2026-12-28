import Link from "next/link";
import { site } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/percentage-calculator/", label: "Percentage Calculator" },
  { href: "/blog/", label: "Blog" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5 font-bold tracking-tight text-ink">
      <svg
        aria-hidden="true"
        width="32"
        height="32"
        viewBox="0 0 128 128"
        className="shrink-0 rounded-[9px] shadow-sm transition-transform group-hover:scale-105"
      >
        <defs>
          <linearGradient id="hdr-logo-bg" x1="0" y1="0" x2="128" y2="128" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#10b981" />
            <stop offset="1" stopColor="#047857" />
          </linearGradient>
          <linearGradient id="hdr-logo-sheen" x1="0" y1="0" x2="0" y2="128" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="128" height="128" rx="28" fill="url(#hdr-logo-bg)" />
        <rect width="128" height="128" rx="28" fill="url(#hdr-logo-sheen)" />
        <circle cx="44" cy="44" r="14" fill="#fff" />
        <circle cx="84" cy="84" r="14" fill="#fff" />
        <path d="M92 36 36 92" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
      </svg>
      <span className="text-[17px]">{site.name}</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <div className="container-page flex h-14 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-surface hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/percentage-calculator/" className="btn btn-primary hidden min-h-9 px-4 py-2 sm:inline-flex">
            Try the Calculator
          </Link>
          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}
