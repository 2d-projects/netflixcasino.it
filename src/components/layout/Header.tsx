"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import siteData from "@/data/siteData";
import Button from "../ui/Button";
import { DesktopNav, MobileNav } from "./MainNav";
import EncodedCtaButton from "../ui/EncodedCtaButton";
import BrandWordmark from "../ui/BrandWordmark";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const mobileMenuId = "mobile-menu";

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMenuOpen(false));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const mobileOverlay =
    menuOpen && mounted ? (
      <>
        <div
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm xl:hidden"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
        <div
          id={mobileMenuId}
          role="dialog"
          aria-modal="true"
          aria-label={siteData.headerAriaOpenMenu}
          className="fixed top-0 right-0 z-[90] flex h-[100dvh] w-full max-w-[17.5rem] translate-x-0 flex-col border-l border-[var(--color-border)] bg-[#0a0202] shadow-2xl transition-transform duration-300 ease-out xl:hidden"
        >
          <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
            <BrandWordmark variant="header" className="text-base" />
            <button
              type="button"
              className="cursor-pointer rounded-full p-1.5 text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-brand-primary-light)] hover:text-white"
              onClick={() => setMenuOpen(false)}
              aria-label={siteData.headerAriaCloseMenu}
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <MobileNav onLinkClick={() => setMenuOpen(false)} />
          <div className="mt-auto border-t border-[var(--color-border)] p-4">
            <EncodedCtaButton
              encodedUrl={siteData.primaryCtaUrlEncoded}
              className="block w-full"
            >
              <Button size="lg" width="full" variant="glow">
                {siteData.headerRegister}
              </Button>
            </EncodedCtaButton>
          </div>
        </div>
      </>
    ) : null;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 flex h-[56px] w-full min-w-0 max-w-[100vw] items-center gap-2 overflow-x-hidden border-b px-3 text-white transition-shadow sm:gap-3 sm:px-6 md:h-[68px] md:px-8 xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:items-center xl:gap-4 xl:px-10 ${
          scrolled
            ? "border-[var(--color-border)] bg-black/95 shadow-[0_4px_24px_rgba(229,9,20,0.15)] backdrop-blur-md"
            : "border-transparent bg-black/80 backdrop-blur-sm"
        }`}
      >
        <EncodedCtaButton
          encodedUrl={siteData.primaryCtaUrlEncoded}
          className="group flex min-w-0 cursor-pointer items-center gap-3 overflow-hidden justify-self-start xl:max-w-md"
        >
          <Image
            src={siteData.brandLogoSrc}
            alt={`${siteData.brandName} logo`}
            width={200}
            height={56}
            className="h-8 w-auto max-h-8 max-w-[132px] shrink-0 object-contain object-left sm:h-9 sm:max-h-9 sm:max-w-[160px]"
            priority
          />
          <BrandWordmark variant="header" className="min-w-0" />
        </EncodedCtaButton>

        <div className="hidden justify-center justify-self-center xl:flex">
          <DesktopNav />
        </div>

        <div className="ml-auto flex shrink-0 flex-row items-center gap-2 justify-self-end sm:gap-3">
          <EncodedCtaButton
            encodedUrl={siteData.primaryCtaUrlEncoded}
            className="hidden h-[36px] cursor-pointer items-center whitespace-nowrap rounded-lg px-3 text-sm font-semibold text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-brand-primary-light)] hover:text-white sm:inline-flex sm:h-[42px] sm:px-4"
          >
            {siteData.headerLogIn}
          </EncodedCtaButton>
          <EncodedCtaButton
            encodedUrl={siteData.primaryCtaUrlEncoded}
            className="shrink-0"
          >
            <Button size="md" width="fit" variant="glow" className="px-3 sm:px-5">
              {siteData.headerRegister}
            </Button>
          </EncodedCtaButton>

          <button
            type="button"
            className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-[var(--color-brand-primary-light)] hover:text-[var(--color-brand-primary)] xl:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-controls={mobileMenuId}
            aria-expanded={menuOpen}
            aria-label={
              menuOpen
                ? siteData.headerAriaCloseMenu
                : siteData.headerAriaOpenMenu
            }
          >
            {menuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </header>
      {mobileOverlay ? createPortal(mobileOverlay, document.body) : null}
    </>
  );
}
