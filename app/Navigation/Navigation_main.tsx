"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

import { BrandLogo } from "@/components/ui";

const links = [
  {
    href: "/",
    label: "Home",
    icon: (
      <path
        d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  },
  {
    href: "/explore",
    label: "Explore",
    icon: (
      <>
        <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="m16 16 4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    )
  },
  {
    href: "/loops",
    label: "Loops",
    icon: (
      <path
        d="M5 17c1.8-4.2 4-6 6.3-6 2.6 0 3.6 2.5 5.3 2.5 1.2 0 2.4-.5 3.4-1.5M7 7.5A2.5 2.5 0 1 1 7 2.5a2.5 2.5 0 0 1 0 5Zm10 13a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  },
  {
    href: "/saved",
    label: "Saved",
    icon: (
      <path
        d="M7 4h10a1 1 0 0 1 1 1v16l-6-3.5L6 21V5a1 1 0 0 1 1-1Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  },
  {
    href: "/profile",
    label: "Profile",
    icon: (
      <>
        <circle cx="12" cy="8" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M5 20c1.4-3 4.1-4.5 7-4.5s5.6 1.5 7 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    )
  }
];

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavIcon(props: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="nav-icon">
      {props.children}
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="nav-search-icon">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 16 4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="nav-icon">
      <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="nav-icon">
      <path d="M4 6.5 9 4l6 2.5L20 4v13.5L15 20l-6-2.5L4 20V6.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 4v13.5M15 6.5V20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function NavigationMain() {
  const pathname = usePathname();

  return (
    <>
      <header className="nav-top desktop-only">
        <div className="container nav-desktop-bar">
          <Link href="/" aria-label="Go to GORA home">
            <BrandLogo compact />
          </Link>
          <div className="nav-desktop-center">
            <nav className="nav-desktop-links">
              {links.map((link) => (
                <Link key={link.href} className="nav-link" data-active={isActive(pathname, link.href)} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="nav-desktop-actions">
            <label className="nav-search-shell" aria-label="Search destinations">
              <SearchIcon />
              <input className="nav-search-input" type="search" placeholder={pathname.startsWith("/loops") ? "Search loops..." : "Search experiences..."} />
            </label>
            <Link className="nav-profile-pill" href="/profile">
              <span className="nav-profile-badge">
                <NavIcon>
                  <circle cx="12" cy="8" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M5 20c1.4-3 4.1-4.5 7-4.5s5.6 1.5 7 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </NavIcon>
              </span>
              <span>Profile</span>
            </Link>
          </div>
        </div>
      </header>

      <header className="mobile-topbar">
        <div className="container mobile-topbar-inner">
          <Link className="mobile-icon-button" href="/map" aria-label="Open map">
            <MapIcon />
          </Link>
          <Link href="/" aria-label="Go to GORA home">
            <BrandLogo compact />
          </Link>
          <Link className="mobile-avatar-button" href="/profile" aria-label="Profile">
            <NavIcon>
              <circle cx="12" cy="8" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M5 20c1.4-3 4.1-4.5 7-4.5s5.6 1.5 7 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </NavIcon>
          </Link>
        </div>
      </header>

      <nav className="nav-bottom" aria-label="Mobile">
        {links.map((link) => (
          <Link
            key={link.href}
            className="nav-link nav-link-mobile"
            data-active={isActive(pathname, link.href)}
            data-featured={link.href === "/loops" ? "true" : "false"}
            href={link.href}
            aria-current={isActive(pathname, link.href) ? "page" : undefined}
          >
            <NavIcon>{link.icon}</NavIcon>
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}

export default NavigationMain;
