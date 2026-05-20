"use client";

import { useMemo, useState } from "react";
import { Dices, Flame, LayoutGrid, Plane, Radio } from "lucide-react";
import siteData from "@/data/siteData";
import GameCard from "@/components/ui/GameCard";
import SectionCta from "@/components/ui/SectionCta";

type FilterId = "popular" | "live" | "crash" | "slot" | "all";

const filterIcons: Record<FilterId, typeof Flame> = {
  popular: Flame,
  live: Radio,
  crash: Plane,
  slot: Dices,
  all: LayoutGrid,
};

const filterIds: FilterId[] = ["popular", "live", "crash", "slot", "all"];

const featuredProviders = [
  "NetEnt",
  "Light & Wonder",
  "Pragmatic Play",
  "Evolution",
  "Play'n GO",
  "Playtech",
];

export default function BestGames() {
  const [activeId, setActiveId] = useState<FilterId>("popular");
  const labels = siteData.gameFilterLabels;

  const filteredGames = useMemo(() => {
    const allGames = siteData.games || [];
    if (activeId === "all") return allGames;
    return allGames.filter((game) => game.categories?.includes(activeId));
  }, [activeId]);

  return (
    <section
      id="best-games"
      className="section-surface px-4 py-12 sm:py-16"
    >
      <div className="mx-auto w-full min-w-0 max-w-6xl">
        <span className="eyebrow-brand">{siteData.bestGamesEyebrow}</span>
        <h2 className="heading-display mt-2 text-2xl sm:text-3xl md:text-4xl">
          {siteData.bestGamesTitle}
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
          {siteData.bestGamesText}
        </p>

        <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
          {filterIds.map((id) => {
            const isActive = activeId === id;
            const Icon = filterIcons[id];
            const label =
              id === "all"
                ? labels.all
                : labels[id as keyof typeof labels];
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveId(id)}
                aria-pressed={isActive}
                className={`inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold uppercase tracking-wide transition-colors sm:h-12 sm:px-5 ${
                  isActive
                    ? "border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)] text-white shadow-[0_0_20px_var(--color-brand-glow)]"
                    : "border-[var(--color-border)] bg-[var(--color-surface-card)] text-[var(--color-text-muted)] hover:border-[var(--color-border-strong)] hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div
          key={activeId}
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5"
        >
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>

        <SectionCta
          label={siteData.bestGamesCtaText}
          className="mt-10"
          aria-label={`${siteData.bestGamesCtaText} — ${siteData.brandName}`}
        />

        <div className="card-glow mt-12 rounded-2xl p-5 sm:p-7">
          <p className="text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
            {siteData.bestGamesSeoIntro}
          </p>

          <h3 className="mt-6 text-xl font-bold uppercase tracking-tight text-white sm:text-2xl">
            {siteData.bestGamesSeoCategoriesTitle}
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {siteData.bestGamesSeoCategories?.map((item, i) => {
              const [head, tail] = item.split(" — ");
              return (
                <div
                  key={i}
                  className="flex gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-3"
                >
                  <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-[var(--color-brand-primary)]" />
                  <p className="text-sm leading-relaxed sm:text-base">
                    <span className="font-semibold text-white">{head}</span>
                    {tail ? (
                      <span className="text-[var(--color-text-muted)]">
                        {" "}
                        — {tail}
                      </span>
                    ) : null}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 border-t border-[var(--color-border)] pt-5">
            <p className="eyebrow-brand text-[0.65rem]">
              {siteData.bestGamesFeaturedStudiosLabel}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {featuredProviders.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-1 text-xs font-medium text-white/90 sm:text-sm"
                >
                  {p}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-[var(--color-text-dim)] sm:text-sm">
              {siteData.bestGamesSeoBlock}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
