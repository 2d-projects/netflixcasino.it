import Image from "next/image";
import {
  CheckCircle2,
  CircleAlert,
  CreditCard,
  Gift,
  HeadphonesIcon,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import EncodedCtaButton from "@/components/ui/EncodedCtaButton";
import SectionCta from "@/components/ui/SectionCta";
import BonusPromoCards from "@/components/ui/BonusPromoCards";
import TrustFeatureBar from "@/components/ui/TrustFeatureBar";
import siteData from "@/data/siteData";

const head = "table-head-brand p-3 text-left text-xs font-bold uppercase tracking-[0.12em] sm:p-4 sm:text-sm";
const cell = "p-3 align-top text-sm text-[var(--color-text-muted)] sm:p-4 sm:text-base";

function SectionEyebrow({ text }: { text: string }) {
  return <span className="eyebrow-brand">{text}</span>;
}

export default function ContentPartThree() {
  return (
    <section className="section-surface-alt px-4 py-12 sm:py-16">
      <div className="mx-auto w-full min-w-0 max-w-6xl space-y-14">
        <article id="bonos-y-promociones" className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-brand-primary-light)] text-[var(--color-brand-primary)]">
              <Gift className="h-5 w-5" />
            </span>
            <SectionEyebrow text="Promozioni" />
          </div>
          <h2 className="heading-display text-2xl sm:text-3xl md:text-4xl">
            {siteData.bonusesSectionTitle}
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
            {siteData.bonusesSectionSubtitle}
          </p>

          <EncodedCtaButton
            encodedUrl={siteData.primaryCtaUrlEncoded}
            className="block w-full min-w-0 max-w-full"
          >
            <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--color-border)] shadow-[0_0_48px_var(--color-brand-glow-soft)] sm:rounded-3xl">
              <Image
                src="/images/bonus.webp"
                alt={`Bonus — ${siteData.brandName}`}
                width={2078}
                height={757}
                sizes="(max-width: 1024px) 100vw, 1200px"
                className="h-auto w-full min-w-0 max-w-full object-cover"
                priority={false}
              />
            </div>
          </EncodedCtaButton>

          <BonusPromoCards />

          <TrustFeatureBar />

          <div className="space-y-3">
            {siteData.gameDistributionBonusesParagraphs.map((p, i) => (
              <p
                key={i}
                className="max-w-3xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg"
              >
                {p}
              </p>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="-mx-2 overflow-x-auto rounded-2xl border border-[var(--color-border)] card-glow sm:mx-0">
              <table className="w-full min-w-[320px] border-collapse text-left">
                <thead>
                  <tr>
                    <th className={head}>Operatore</th>
                    <th className={head}>Licenza</th>
                    <th className={head}>Bonus</th>
                  </tr>
                </thead>
                <tbody>
                  {siteData.operatorsTable.map((row, i) => (
                    <tr
                      key={row.operator}
                      className={`${i % 2 === 0 ? "bg-[var(--color-surface-card)]" : "bg-[var(--color-surface-raised)]"} ${i !== 0 ? "border-t border-[var(--color-border)]" : ""}`}
                    >
                      <td className={`${cell} font-semibold text-white`}>
                        {row.operator}
                      </td>
                      <td className={cell}>{row.license}</td>
                      <td className={cell}>{row.bonus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="-mx-2 overflow-x-auto rounded-2xl border border-[var(--color-border)] card-glow sm:mx-0">
              <table className="w-full min-w-[320px] border-collapse text-left">
                <thead>
                  <tr>
                    <th className={head}>Meccanica</th>
                    <th className={head}>Dettaglio</th>
                  </tr>
                </thead>
                <tbody>
                  {siteData.bonusContributionsTable.map((row, i) => (
                    <tr
                      key={row.gameType}
                      className={`${i % 2 === 0 ? "bg-[var(--color-surface-card)]" : "bg-[var(--color-surface-raised)]"} ${i !== 0 ? "border-t border-[var(--color-border)]" : ""}`}
                    >
                      <td className={`${cell} font-semibold text-white`}>
                        {row.gameType}
                      </td>
                      <td className={cell}>{row.contribution}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <SectionCta
            label={siteData.gameDistributionCtaText}
            className="mt-2"
            aria-label={`${siteData.gameDistributionCtaText} — ${siteData.brandName}`}
          />
        </article>

        <article className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-brand-primary-light)] text-[var(--color-brand-primary)]">
              <CreditCard className="h-5 w-5" />
            </span>
            <SectionEyebrow text="Cassa" />
          </div>
          <h2 className="heading-display text-2xl sm:text-3xl">
            {siteData.contentPartThreePaymentsTitle}
          </h2>
          <div className="space-y-3">
            {siteData.paymentsSeoParagraphs.map((p, i) => (
              <p
                key={i}
                className="max-w-3xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg"
              >
                {p}
              </p>
            ))}
            <p className="max-w-3xl rounded-xl border-l-4 border-[var(--color-brand-primary)] card-glow p-4 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
              {siteData.paymentsSeoFooter}
            </p>
          </div>

          <div className="-mx-2 overflow-x-auto rounded-2xl border border-[var(--color-border)] card-glow sm:mx-0">
            <table className="w-full min-w-[420px] border-collapse text-left">
              <thead>
                <tr>
                  <th className={head}>Metodo</th>
                  <th className={head}>Deposito min.</th>
                  <th className={head}>Prelievo</th>
                </tr>
              </thead>
              <tbody>
                {siteData.paymentsMethodsTable.map((row, i) => (
                  <tr
                    key={row.method}
                    className={`${i % 2 === 0 ? "bg-[var(--color-surface-card)]" : "bg-[var(--color-surface-raised)]"} ${i !== 0 ? "border-t border-[var(--color-border)]" : ""}`}
                  >
                    <td className={`${cell} font-semibold text-white`}>
                      {row.method}
                    </td>
                    <td className={cell}>{row.minDeposit}</td>
                    <td className={cell}>{row.withdrawalTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="-mx-2 overflow-x-auto rounded-2xl border border-[var(--color-border)] card-glow sm:mx-0">
            <table className="w-full min-w-[320px] border-collapse text-left">
              <thead>
                <tr>
                  <th className={head}>Voce</th>
                  <th className={head}>Dettaglio</th>
                </tr>
              </thead>
              <tbody>
                {siteData.paymentsSummaryTable.map((row, i) => (
                  <tr
                    key={row.operation}
                    className={`${i % 2 === 0 ? "bg-[var(--color-surface-card)]" : "bg-[var(--color-surface-raised)]"} ${i !== 0 ? "border-t border-[var(--color-border)]" : ""}`}
                  >
                    <td className={`${cell} font-semibold text-white`}>
                      {row.operation}
                    </td>
                    <td className={cell}>{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <SectionCta
            label={siteData.paymentsDepositCtaText}
            className="mt-2"
            aria-label={`${siteData.paymentsDepositCtaText} — ${siteData.brandName}`}
          />
        </article>

        <div className="grid gap-5 md:grid-cols-2">
          <article className="card-glow rounded-2xl p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-brand-primary)]">
              <Smartphone className="h-5 w-5" />
            </span>
            <h2 className="mt-3 text-xl font-bold uppercase tracking-tight text-white sm:text-2xl">
              {siteData.contentPartThreeMobileTitle}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[var(--color-text-muted)]">
              {siteData.contentPartThreeMobileText}
            </p>
          </article>

          <article className="card-glow rounded-2xl p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-brand-primary)]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h2 className="mt-3 text-xl font-bold uppercase tracking-tight text-white sm:text-2xl">
              {siteData.contentPartThreeSecurityTitle}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[var(--color-text-muted)]">
              {siteData.contentPartThreeSecurityText}
            </p>
          </article>

          <article className="card-glow rounded-2xl p-6 md:col-span-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-brand-primary)]">
              <HeadphonesIcon className="h-5 w-5" />
            </span>
            <h2 className="mt-3 text-xl font-bold uppercase tracking-tight text-white sm:text-2xl">
              {siteData.contentPartThreeSupportTitle}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[var(--color-text-muted)]">
              {siteData.contentPartThreeSupportText}
            </p>
          </article>
        </div>

        <article className="card-glow grid gap-4 rounded-2xl p-6 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-[var(--color-brand-primary)]" />
              <h3 className="text-lg font-bold uppercase tracking-tight text-white sm:text-xl">
                Punti di forza
              </h3>
            </div>
            <ul className="mt-3 space-y-2 text-base leading-relaxed text-[var(--color-text-muted)]">
              {siteData.contentPartThreeStrengths.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <CircleAlert className="h-5 w-5 text-[var(--color-coral)]" />
              <h3 className="text-lg font-bold uppercase tracking-tight text-white sm:text-xl">
                Da sapere
              </h3>
            </div>
            <ul className="mt-3 space-y-2 text-base leading-relaxed text-[var(--color-text-muted)]">
              {siteData.contentPartThreeTradeoffs.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-coral)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
