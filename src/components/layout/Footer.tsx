"use client";

import Image from "next/image";
import { Facebook, Send, Twitter } from "lucide-react";
import siteData from "@/data/siteData";
import EncodedCtaButton from "../ui/EncodedCtaButton";
import BrandWordmark from "../ui/BrandWordmark";

function handleFooterAnchorClick(href: string) {
  if (!href.startsWith("#")) {
    return;
  }

  const targetId = href.slice(1);
  const targetSection = document.getElementById(targetId);
  if (!targetSection) {
    return;
  }

  const header = document.querySelector("header");
  const headerHeight = header instanceof HTMLElement ? header.offsetHeight : 0;
  const targetTop =
    targetSection.getBoundingClientRect().top +
    window.scrollY -
    headerHeight -
    8;

  window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
  window.history.replaceState(
    {},
    "",
    window.location.pathname + window.location.search,
  );
}

export default function Footer() {
  return (
    <footer className="bg-footer-cinematic border-t border-[var(--color-border)] text-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div className="flex min-w-[180px] flex-col gap-4">
            <EncodedCtaButton
              encodedUrl={siteData.primaryCtaUrlEncoded}
              className="group flex cursor-pointer items-center gap-3"
            >
              <Image
                src={siteData.brandLogoSrc}
                alt={`${siteData.brandName} logo`}
                width={200}
                height={56}
                className="h-10 w-auto max-h-10 max-w-[140px] shrink-0 object-contain object-left"
              />
              <div className="flex min-w-0 flex-col leading-tight">
                <BrandWordmark variant="footer" />
                <span className="mt-1 text-xs text-white/70 sm:text-sm">
                  {siteData.footerTagline}
                </span>
              </div>
            </EncodedCtaButton>

            <p className="max-w-sm text-sm leading-relaxed text-[var(--color-text-muted)]">
              {siteData.footerDescription}
            </p>

            <div className="flex items-center gap-2 pt-2">
              <EncodedCtaButton
                encodedUrl={siteData.primaryCtaUrlEncoded}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-brand-primary-light)] text-white/90 transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-brand-primary)]"
                aria-label={siteData.socialXLabel}
              >
                <Twitter className="h-5 w-5" />
              </EncodedCtaButton>
              <EncodedCtaButton
                encodedUrl={siteData.primaryCtaUrlEncoded}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-brand-primary-light)] text-white/90 transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-brand-primary)]"
                aria-label={siteData.socialFacebookLabel}
              >
                <Facebook className="h-5 w-5" />
              </EncodedCtaButton>
              <EncodedCtaButton
                encodedUrl={siteData.primaryCtaUrlEncoded}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-brand-primary-light)] text-white/90 transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-brand-primary)]"
                aria-label={siteData.socialTelegramLabel}
              >
                <Send className="h-5 w-5" />
              </EncodedCtaButton>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--color-brand-primary)]">
              {siteData.footerBonusesHeading}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-text-muted)] sm:text-base">
              {siteData.footerOffers.map((item) => (
                <li key={item.label}>
                  <EncodedCtaButton
                    encodedUrl={siteData.primaryCtaUrlEncoded}
                    className="cursor-pointer text-left transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </EncodedCtaButton>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--color-brand-primary)]">
              {siteData.footerInfoHeading}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-text-muted)] sm:text-base">
              {siteData.footerInfoLinks.map((item) => (
                <li key={item.label}>
                  {"href" in item && item.href ? (
                    <a
                      href={item.href}
                      className="inline-block cursor-pointer text-left transition-colors hover:text-white hover:underline"
                      onClick={(event) => {
                        event.preventDefault();
                        handleFooterAnchorClick(item.href!);
                      }}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <EncodedCtaButton
                      encodedUrl={siteData.primaryCtaUrlEncoded}
                      className="cursor-pointer text-left transition-colors hover:text-white hover:underline"
                    >
                      {item.label}
                    </EncodedCtaButton>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--color-brand-primary)]">
              Pagamenti
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {siteData.footerPaymentMethods.map((m) => (
                <li
                  key={m}
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-brand-primary-light)] px-3 py-1 text-xs font-medium text-white/90"
                >
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--color-border)] pt-6 text-xs">
          <a
            href="https://www.adm.gov.it/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white/80 underline-offset-2 hover:text-[var(--color-brand-primary)] hover:underline"
          >
            ADM — registro concessionari
          </a>
          <a
            href="https://www.giocoresponsabile.it/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white/80 underline-offset-2 hover:text-[var(--color-brand-primary)] hover:underline"
          >
            Gioco responsabile
          </a>
          <span className="text-white/60">Solo per maggiorenni</span>
        </div>

        <div className="mt-6 space-y-1 text-xs text-[var(--color-text-dim)] sm:text-sm">
          <p>
            © {new Date().getFullYear()} {siteData.brandName}.{" "}
            {siteData.footerCopyright}
          </p>
          <p>{siteData.footerLicenseLine}</p>
        </div>
      </div>
    </footer>
  );
}
