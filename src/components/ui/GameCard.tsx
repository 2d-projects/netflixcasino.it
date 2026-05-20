import type { Game } from "@/data/siteData";
import Image from "next/image";
import EncodedCtaButton from "./EncodedCtaButton";
import siteData from "@/data/siteData";

type GameCardProps = {
  game: Game;
};

export default function GameCard({ game }: GameCardProps) {
  return (
    <EncodedCtaButton
      encodedUrl={siteData.primaryCtaUrlEncoded}
      className="block h-full"
    >
      <article className="card-glow h-full overflow-hidden rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-[0_0_24px_var(--color-brand-glow)]">
        <div className="relative aspect-video w-full overflow-hidden bg-[var(--color-surface-raised)]">
          <Image
            src={game.image}
            alt={`${game.title} by ${game.provider}`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain object-center"
          />
        </div>
        <div className="border-t border-[var(--color-border)] p-3">
          <h3 className="truncate text-sm font-semibold text-white">
            {game.title}
          </h3>
          <p className="truncate text-xs text-[var(--color-text-muted)]">
            {game.provider}
          </p>
        </div>
      </article>
    </EncodedCtaButton>
  );
}
