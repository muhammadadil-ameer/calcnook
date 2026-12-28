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
        viewBox="0 0 1459 1475"
        className="shrink-0 rounded-[9px] shadow-sm transition-transform group-hover:scale-105"
      >
        <defs>
          <linearGradient id="hdr-logo-bg" x1="0" y1="0" x2="1459" y2="1475" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#10b981" />
            <stop offset="1" stopColor="#047857" />
          </linearGradient>
          <linearGradient id="hdr-logo-sheen" x1="0" y1="0" x2="0" y2="1475" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="1459" height="1475" rx="320" fill="url(#hdr-logo-bg)" />
        <rect width="1459" height="1475" rx="320" fill="url(#hdr-logo-sheen)" />
        <g transform="translate(0,1475) scale(0.1,-0.1)" fill="#ffffff">
          <path d="M4790 11815 c-495 -71 -912 -277 -1256 -620 -131 -131 -233 -257 -319 -396 -303 -489 -402 -1047 -289 -1619 100 -505 415 -1001 835 -1315 286 -214 564 -334 939 -406 112 -22 135 -23 1003 -26 488 -2 887 -6 887 -9 0 -6 -68 -87 -640 -764 -239 -283 -543 -643 -675 -800 -131 -157 -352 -418 -489 -580 -137 -162 -290 -344 -341 -405 -51 -60 -222 -263 -380 -450 -271 -322 -825 -982 -1037 -1234 l-96 -116 611 -3 c596 -2 614 -2 682 19 158 47 180 68 624 599 830 992 930 1111 1106 1320 100 118 275 328 390 465 380 454 568 678 685 816 63 74 329 392 591 705 262 313 599 716 750 895 415 494 537 639 1009 1204 239 286 690 824 1002 1195 959 1143 1278 1525 1278 1533 0 4 -262 7 -582 7 -646 0 -662 -2 -784 -63 -38 -19 -91 -54 -117 -78 -27 -23 -175 -193 -330 -378 -155 -185 -369 -440 -477 -567 -282 -333 -376 -445 -1190 -1409 -47 -55 -195 -230 -330 -389 -135 -159 -270 -319 -300 -356 -30 -36 -67 -81 -82 -98 l-27 -32 -1247 0 c-1219 0 -1249 1 -1348 21 -232 47 -436 159 -601 330 -153 159 -244 320 -297 527 -190 744 367 1462 1132 1462 583 0 1076 -432 1160 -1015 37 -258 -25 -544 -170 -785 l-48 -80 566 0 567 0 29 96 c122 411 126 819 11 1222 -203 708 -766 1287 -1459 1497 -220 66 -361 87 -621 91 -159 2 -259 -1 -325 -11z" />
          <path d="M8517 7261 c-256 -300 -375 -441 -535 -635 l-133 -161 903 -5 903 -5 117 -32 c489 -132 823 -514 889 -1018 24 -183 -11 -411 -90 -595 -129 -300 -401 -547 -716 -649 -149 -49 -197 -56 -380 -55 -149 1 -182 4 -266 26 -337 90 -601 300 -756 604 -44 85 -86 202 -107 296 -18 82 -25 225 -15 320 22 218 90 395 233 611 l18 27 -580 0 c-341 0 -583 -4 -586 -9 -11 -17 -74 -275 -92 -376 -29 -156 -27 -557 3 -720 91 -493 300 -874 674 -1232 327 -313 747 -510 1222 -573 120 -15 435 -12 567 6 471 64 878 260 1214 584 257 247 434 515 554 840 90 241 130 445 139 700 13 390 -67 743 -251 1095 -80 154 -134 237 -234 361 -371 462 -871 740 -1442 803 -52 6 -312 12 -577 14 l-483 3 -193 -225z" />
        </g>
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
