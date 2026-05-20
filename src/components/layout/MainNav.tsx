"use client";
import type { MouseEvent } from "react";
import siteData from "@/data/siteData";

type NavLink = {
  name: string;
  href: string;
};

const navLinks: NavLink[] = [...siteData.navLinks];

function handleNavClick(
  event: MouseEvent<HTMLAnchorElement>,
  href: string,
  onLinkClick?: () => void,
) {
  onLinkClick?.();
  event.preventDefault();

  if (href === "#top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(
      {},
      "",
      window.location.pathname + window.location.search,
    );
    return;
  }

  const targetId = href.startsWith("#") ? href.slice(1) : href;
  const targetSection = document.getElementById(targetId);
  if (!targetSection) {
    return;
  }

  const header = document.querySelector("header");
  const headerHeight = header instanceof HTMLElement ? header.offsetHeight : 0;
  const targetTop =
    targetSection.getBoundingClientRect().top + window.scrollY - headerHeight - 8;

  window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
  window.history.replaceState(
    {},
    "",
    window.location.pathname + window.location.search,
  );
}

export function DesktopNav() {
  return (
    <nav
      className="flex flex-row items-center gap-1 2xl:gap-2"
      aria-label="Navigazione principale"
    >
      {navLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          className="relative cursor-pointer rounded-md px-3 py-2 text-base font-semibold text-[var(--color-nav)] transition-colors hover:bg-[var(--color-brand-primary-light)] hover:text-[var(--color-nav-hover)] lg:text-[15px]"
          onClick={(event) => handleNavClick(event, link.href)}
        >
          {link.name}
        </a>
      ))}
    </nav>
  );
}

type MobileNavProps = {
  onLinkClick?: () => void;
};

export function MobileNav({ onLinkClick }: MobileNavProps) {
  return (
    <nav
      className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4"
      aria-label="Navigazione mobile"
    >
      {navLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          className="cursor-pointer rounded-lg px-3 py-3 text-left text-base font-semibold text-white transition-colors hover:bg-[var(--color-brand-primary-light)] hover:text-[var(--color-brand-primary)]"
          onClick={(event) => handleNavClick(event, link.href, onLinkClick)}
        >
          {link.name}
        </a>
      ))}
    </nav>
  );
}
