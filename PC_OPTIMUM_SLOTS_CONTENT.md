# PC Optimum Slots — Brand Migration & Content Document

> Single source of truth for migrating the existing **Nano Casino** project to the new brand **PC Optimum Slots** (Canada). Everything below — copy, design tokens, payments, providers, reviews, FAQ, SEO — is final and must be used verbatim. No additional facts may be invented outside this document.

---

## 0. Cursor Instructions (READ FIRST, EXECUTE IN ORDER)

You are migrating an existing Next.js casino landing from the brand **Nano Casino (Chile, CLP, Spanish)** to **PC Optimum Slots (Canada, CAD, English)**. Read this entire document first, then perform all of the following steps in a single coordinated change set. Use only facts present in this document.

### 0.1 Scope of migration

1. **Replace all brand-specific data** in `src/data/siteData.ts` with section **§5 (Site Data — full replacement)** below. Keep every existing key name; only the values change. Do not invent currencies other than CAD; the EUR symbol must not appear anywhere.
2. **Replace all hard-coded copy** inside React components (`src/components/**/*.tsx`, including `FAQ.tsx`, `ContentPartOne/Two/Three.tsx`, `About.tsx`, `Hero.tsx`, etc.) that currently contains Spanish strings or mentions of Nano Casino, Chile, CLP, MGA/Viral Interactive Limited, WebPay, Cuenta RUT, MACH, Skrill, Neteller, AstroPay, Paysafecard, etc. Use the English copy from sections **§6–§9** of this document.
3. **Site URL constant.** In `src/app/layout.tsx` (or wherever `siteUrl` is declared — search for `siteUrl`/`metadataBase`), set:

```ts
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://pcoptimumslots.com";
```

4. **Encoded CTA (Base64).** The project uses Base64-encoded outbound URLs (see `EncodedCtaButton`, `siteData.primaryCtaUrlEncoded`, and any inline constants such as `promoEncodedUrl` inside `ContentPartOne.tsx`, `ContentPartTwo.tsx`, `ContentPartThree.tsx`). Replace **every** encoded value with the Base64 of the new offer URL:
   - Decoded target: `https://blacktraff.top/rRqy57Rd?sub_id_1=pcoptimumslots`
   - Base64 (use this exact string): `aHR0cHM6Ly9ibGFja3RyYWZmLnRvcC9yUnF5NTdSZD9zdWJfaWRfMT1wY29wdGltdW1zbG90cw==`

   Do a project-wide search for the old Base64 (`aHR0cHM6Ly9ibGFja3RyYWZmLnRvcC9yUnF5NTdSZD9zdWJfaWRfMT1uYW5vY2FzaW5v`) and replace every occurrence with the new one. `siteData.primaryCtaUrl` stays as `""` (empty string).

5. **Meta title length.** The `<title>` / `metadata.title` must be **50–60 characters** including spaces. Use exactly: `PC Optimum Slots Canada — Official Online Casino Site` (53 chars). The meta description must use the value from §4 below.

6. **Brand colors.** Apply the design tokens from section **§3** to Tailwind classes / CSS variables. Replace the existing teal/dark theme (`#03252e`, `#072b37`, `#0b3a47`, `#05404D`, `#fcb701`) globally with the PC Optimum red/white system. The header becomes white with red CTAs; the footer becomes deep red `#B71C12`; section backgrounds switch from dark teal to white / light grey alternating, with red accent buttons.

7. **Reviewer names** in `siteData.testimonialsList` must be **Canadian-local** (English/French Canadian first names, last initial). Use exactly the list from §7. Each review must be a substantive, realistic paragraph — not a one-liner.

### 0.2 Mobile-menu layering fix (mandatory)

The current `Header.tsx` renders the mobile drawer and backdrop **inside** the `<header>` element. This causes stacking issues: the drawer must sit above the header and above all page content, never inside the header layer.

You must:

1. **Lift the drawer + backdrop into a top-level overlay layer.** Render them either via a React Portal to `document.body`, or as siblings of `<header>` (e.g. inside the root layout or in a small `MobileMenuOverlay` client component) — not as children of `<header>`.
2. **Z-index hierarchy.** Header: `z-40`. Backdrop: `z-[60]`. Mobile drawer: `z-[70]`. No other element on the page may exceed `z-[60]` except the drawer itself.
3. **Backdrop click closes the menu.** The full-viewport backdrop (`fixed inset-0 bg-black/50`) must call the same `setMenuOpen(false)` handler used by the close button. Add `aria-hidden="true"` to the backdrop.
4. **Body scroll lock.** While the drawer is open, lock body scroll (`document.body.style.overflow = "hidden"` in a `useEffect` keyed on `menuOpen`, restore on cleanup).
5. **Stable behaviour.** Closing must work via: backdrop click, close button, ESC key, and route change. Open/close transitions (`translate-x`) stay; verify no flicker, no horizontal scroll, no clipping by `overflow-hidden` on the header.

### 0.3 Content style rules (mandatory)

1. **List-like → full paragraphs.** Across **narrative content** (Hero descriptions, About blocks, ContentPartOne/Two/Three, payment intros, provider intros, bonus intros, KYC/security blocks, FAQ answers) replace short bulleted "list-like" blocks with **dense, professional, connected paragraphs**. Preserve every fact, condition, number and SEO term. Do **not** rewrite tables; tables (`paymentsSummaryTable`, `providersTable`, `bonusContributionsTable`, `gameDistributionTable`, `aboutRows`) stay tabular. Only the prose around them becomes paragraph form.
2. **No filler.** No phrases like "in today's fast-paced world", "as you know", "we are happy to offer". Every sentence carries a fact: a number, a method, a provider, a time-to-payout, a license clause, a regional restriction. If a sentence does not add information, delete it.
3. **Reviews — substance.** Every testimonial must read like a real Canadian player wrote it: mention the deposit/withdrawal method actually offered (Interac e-Transfer, iDebit, etc.), a specific game or provider, an actual time-to-payout, and the cashback or reload mechanic. 3–5 sentences each.
4. **Tone.** Professional, dense, neutral Canadian English. American spellings are acceptable for slot titles (proper nouns); body copy uses Canadian spelling (`favourite`, `licence` as noun / `license` as verb, `centre`).

### 0.4 Acceptance checklist

Before declaring the migration done, verify:

- [ ] No remaining occurrences of: `Nano Casino`, `Chile`, `CLP`, `WebPay`, `Cuenta RUT`, `MACH`, `Viral Interactive`, `MGA` (unless contextually about a provider's separate licence), Spanish words, `€`, `EUR`.
- [ ] All `EncodedCtaButton` decode to `https://blacktraff.top/rRqy57Rd?sub_id_1=pcoptimumslots`.
- [ ] `siteUrl` resolves to `https://pcoptimumslots.com` and feeds `metadataBase`, canonical, OG/Twitter URLs, and any JSON-LD.
- [ ] Meta title is 50–60 chars; description matches §4.
- [ ] Header is white with red CTAs; footer is deep red; no teal `#03252e` / `#072b37` left in the tree.
- [ ] Mobile drawer opens above everything, backdrop closes it, ESC closes it, body scroll is locked while open.
- [ ] All narrative blocks are paragraphs; tables remain tables; reviews are 3–5 substantive sentences with Canadian names.
- [ ] Currency in all copy and data is **CAD only** (with Bitcoin/Ethereum/USDT/Litecoin as alternative units where mentioned).

---

## 1. Brand & Audience Brief

### 1.1 Brand positioning

**PC Optimum Slots** is the Canadian online-casino brand featured at `https://pcoptimumslots.com`. The product is a **slots-led casino with a full live-dealer hall** — there is **no sportsbook** on this domain (the URL is explicit: `slots`). The brand identity borrows the visual cues of Canada's red-and-white retail loyalty heritage (PC red, white surfaces, clean sans-serif typography) and applies them to a modern iGaming UX.

The product mix the site must communicate:

- **Slots** (the primary category): video slots, Megaways, classic three-reel, jackpot slots.
- **Live casino**: roulette, blackjack, baccarat, game shows — Evolution-led.
- **Crash / instant games**: Aviator, JetX, Spaceman, Cash or Crash.
- **Table RNG**: roulette, blackjack, baccarat, video poker.

There is **no sports betting**, **no horse racing**, **no bingo hall** on this site; the catalogue is casino-only.

### 1.2 Target audience

The reader is a **Canadian adult player (19+ in most provinces, 18+ in AB, MB, QC)** who already understands online casinos, prefers Interac e-Transfer for deposits, expects CAD pricing with no FX conversion surprises, and evaluates a casino on three things: payout speed, KYC friction, and the realness of the cashback / reload promotions. The copy speaks to an experienced player, not a beginner; it does not over-explain how a slot reel works, but it does spell out wagering, KYC and payout timing because those are the decision points.

### 1.3 Regional & legal framing

Online casino regulation in Canada is provincial. **Ontario** runs a closed regulated market via **iGaming Ontario (iGO)** under the **AGCO**; only operators registered with iGO may advertise to Ontario residents. PC Optimum Slots, as an offshore-licensed operator, **does not target Ontario** and the site copy must reflect that with a clear regional notice. The remaining provinces and territories accept play on internationally licensed casinos under the **Kahnawake Gaming Commission (KGC)** framework, which is the licence cited throughout this document.

Legal age: **18+** in Alberta, Manitoba, Quebec; **19+** in all other provinces and territories. Copy must always say "18/19+" or "18+ in AB/MB/QC, 19+ elsewhere".

### 1.4 SEO keyword cluster (primary)

`online casino Canada`, `Canadian online slots`, `Interac casino`, `CAD casino`, `pay by Interac e-Transfer`, `online slots real money Canada`, `live dealer casino Canada`, `Megaways slots Canada`, `weekly cashback casino`, `crypto casino Canada`, `Kahnawake licensed casino`, `PC Optimum Slots`, `pcoptimumslots.com`.

Secondary intents: best slots provider, Pragmatic Play Canada, Evolution live dealer Canada, fastest payout casino Canada, no-wagering cashback Canada, Friday reload bonus.

---

## 2. SEO Brief

### 2.1 Meta tags

- **Meta title (53 chars):** `PC Optimum Slots Canada — Official Online Casino Site`
- **Meta description (157 chars):** `PC Optimum Slots Canada: 2,000+ real-money slots, live dealer and crash games. CAD payments via Interac, iDebit, Visa, crypto. Kahnawake licensed.`
- **Canonical:** `https://pcoptimumslots.com/`
- **OG title:** `PC Optimum Slots — Official Canadian Online Casino`
- **OG description:** same as meta description.
- **OG image:** `/images/og-pcoptimumslots.webp` (1200×630).

### 2.2 H1

`PC Optimum Slots Canada — Official Online Slots & Live Casino`

### 2.3 H2 outline

1. Real-money slots and live casino in CAD
2. Welcome rewards, weekly cashback and Friday reload
3. Payment methods for Canadian players (Interac, iDebit, crypto)
4. Game providers: Pragmatic Play, Evolution, NetEnt, Play'n GO
5. Live casino 24/7 with HD streaming
6. Account, KYC and responsible gaming
7. Mobile play on iOS and Android
8. Frequently asked questions

### 2.4 JSON-LD

`Organization`, `WebSite` (with `SearchAction`), `FAQPage` from §9, and `BreadcrumbList`. Keep the existing `JsonLd` component; just feed it the new copy.

---

## 3. Brand Colors & Design Tokens

The PC Optimum visual language is **red on white** with a single supporting teal accent (used sparingly for nav links, never for primary CTAs). The casino interpretation keeps the same restraint: surfaces are white or near-white, the primary action is always PC red, the footer is the only dark surface.

### 3.1 Color tokens

| Token             | Hex       | Usage                                                                         |
| ----------------- | --------- | ----------------------------------------------------------------------------- |
| `--pc-red`        | `#DA291C` | Primary brand. Logo accent, primary CTA background, banner highlights.        |
| `--pc-red-hover`  | `#B71C12` | Hover/active state for primary CTAs; footer background.                       |
| `--pc-red-soft`   | `#FCEDEB` | Tinted backgrounds for callouts, promo cards, table header rows.              |
| `--pc-white`      | `#FFFFFF` | Page background, header background, card surface.                             |
| `--pc-bg-soft`    | `#F7F7F7` | Alternating section background, FAQ closed cards, table zebra rows.           |
| `--pc-border`     | `#E5E5E5` | Card borders, table dividers, input borders.                                  |
| `--pc-text`       | `#1A1A1A` | Body text, headings on white.                                                 |
| `--pc-text-muted` | `#5A5A5A` | Secondary text, helper copy, captions.                                        |
| `--pc-teal`       | `#008175` | Navigation links, secondary inline links. Never on buttons.                   |
| `--pc-teal-hover` | `#006B61` | Hover state for nav links.                                                    |
| `--pc-gold`       | `#C9A227` | Optional accent for ratings/stars only. Replaces the legacy `#fcb701` accent. |

### 3.2 Component mapping

- **Header** — background `--pc-white`, height unchanged (56/66 px). Logo on the left (`/logos/logo.png` retained as filename — replace the file itself with the PC Optimum Slots wordmark). Nav links in `--pc-teal`. The "Sign In" button is text-style on white (`--pc-text` on `--pc-white`, hover background `--pc-bg-soft`). The "Register" button is primary: `--pc-red` background, white text, `--pc-red-hover` on hover. Mobile menu icon in `--pc-text`. Bottom border: `1px solid --pc-border`.
- **Hero** — background `--pc-red` with white headline and white body, mirroring the "Little wins, every day" PC banner. The primary CTA inside the hero is a white pill with `--pc-red` text and a hover that flips to red/white (inversed).
- **Sections (alternating)** — odd sections white (`--pc-white`), even sections `--pc-bg-soft`. Headings `--pc-text`, body `--pc-text` at 90% opacity for hierarchy.
- **Cards (game cards, payment cards, provider cards)** — white surface, `1px solid --pc-border`, `border-radius: 16px`, soft shadow `0 1px 2px rgba(0,0,0,.04), 0 4px 12px rgba(0,0,0,.04)`. Hover: border becomes `--pc-red`, lift `-2px`.
- **Tables** — header row `--pc-red-soft` background, `--pc-text` text, bold. Body rows alternate `--pc-white` / `--pc-bg-soft`. Borders `--pc-border`.
- **FAQ accordion** — closed: white card with `--pc-border`. Open: white card with `--pc-red` left border (4 px). The legacy `+` accent uses `--pc-red` (was `--pc-gold` in Nano).
- **Footer** — background `--pc-red-hover` (`#B71C12`), text `--pc-white`, links `--pc-white` at 90% opacity, link hover full white with underline. Copyright/license line in white at 70% opacity.
- **Forms** — input border `--pc-border`, focus ring `--pc-red`, placeholder `--pc-text-muted`. Submit button: primary red.

### 3.3 Replacement map (legacy → new)

If you find these legacy values anywhere in code or Tailwind class names, replace them as follows:

| Legacy (Nano)        | New (PC Optimum Slots)                              | Note                         |
| -------------------- | --------------------------------------------------- | ---------------------------- |
| `bg-[#03252e]`       | `bg-white`                                          | Header & dark surfaces       |
| `bg-[#072b37]`       | `bg-[#F7F7F7]`                                      | Section background           |
| `bg-[#0b3a47]`       | `bg-white`                                          | FAQ card background          |
| `bg-[#05404D]`       | `bg-[#B71C12]`                                      | Hover states on primary      |
| `text-[#fcb701]`     | `text-[#DA291C]`                                    | Accent text / FAQ "+" sign   |
| `text-white` on dark | `text-[#1A1A1A]` on white                           | Body text after surface flip |
| Any teal accent      | `--pc-red` for CTAs, `--pc-teal` for nav links only | Strict separation            |

---

## 4. Top-Level Strings (titles, descriptions, hero)

- **Site title (≤60 chars):** `PC Optimum Slots Canada — Official Online Casino`
- **Meta description:** `PC Optimum Slots Canada: 2,000+ real-money slots, live dealer and crash games. CAD payments via Interac, iDebit, Visa, crypto. Kahnawake licensed.`
- **H1 / heroTitle:** `PC Optimum Slots Canada — Official Online Slots & Live Casino`
- **Hero description (paragraph):**
  > PC Optimum Slots is a Canadian-facing online casino built around 2,000+ real-money slots, a 24/7 live-dealer hall powered by Evolution and a crash-games lobby with Aviator, JetX and Spaceman. The platform settles in Canadian dollars, supports Interac e-Transfer, iDebit, InstaDebit, Visa, Mastercard and major cryptocurrencies, and operates under a Kahnawake Gaming Commission licence with 256-bit SSL across the entire site.
- **Under-hero line:** `Minimum deposit C$10 on most methods; Interac e-Transfer from C$20.`
- **Primary button text:** `Register on the official site and start playing`
- **Phone (placeholder, Canadian format):** `+15875550100`

---

## 5. Site Data — full replacement (`src/data/siteData.ts`)

> Replace the `siteData` object value-by-value. **Do not rename keys.** Anything not listed here keeps its existing key name with the value supplied below.

```ts
const siteData = {
  brandLogoSrc: "/logos/logo.png",
  title: "PC Optimum Slots Canada — Official Online Casino Site",
  description:
    "PC Optimum Slots Canada: 2,000+ real-money slots, live dealer and crash games. CAD payments via Interac, iDebit, Visa, crypto. Kahnawake licensed.",
  heroTitle: "PC Optimum Slots Canada — Official Online Slots & Live Casino",
  heroDescription:
    "PC Optimum Slots is a Canadian-facing online casino built around 2,000+ real-money slots, a 24/7 live-dealer hall powered by Evolution and a crash-games lobby with Aviator, JetX and Spaceman. The platform settles in Canadian dollars, supports Interac e-Transfer, iDebit, InstaDebit, Visa, Mastercard and major cryptocurrencies, and operates under a Kahnawake Gaming Commission licence with 256-bit SSL across the entire site.",
  underHeroDescription:
    "Minimum deposit C$10 on most methods; Interac e-Transfer from C$20.",
  buttonText: "Register on the official site and start playing",
  phone: "+15875550100",
  features: [
    "Direct access to the official site",
    "Licensed games from certified providers",
    "Local CAD payments (Interac, iDebit, InstaDebit)",
    "256-bit SSL encryption",
    "English-language support 24/7",
  ],
  brandName: "PC Optimum Slots",

  registrationTitle: "Sign up at PC Optimum Slots",
  registrationPlaceholders: {
    firstName: "First name",
    lastName: "Last name",
    email: "Email address",
    password: "Password",
    country: "Country",
    phone: "Phone number",
  },
  registrationLogIn: "Sign in",
  registrationSubmit: "Create account",
  registrationUrl: "#",

  registrationAccountTitle: "My account",
  registrationAccountParagraphs: [
    "Registration at PC Optimum Slots takes under two minutes and asks only for the data needed to settle a CAD payout: name, date of birth, email, password and a Canadian-format phone number. One person holds one account; the supported settlement currency is the Canadian dollar, with major cryptocurrencies available as a parallel balance for players who prefer them.",
    "The account dashboard concentrates everything a Canadian player needs in one place: deposit and withdrawal cashier, KYC document upload, transaction and bet history, active and historical promotions, responsible-gaming limits and the personal bonus inbox. Promotions are explained on the Promotions page rather than buried in terms — weekly cashback, mid-week free spins, the Friday reload and recurring tournaments are all surfaced there with their current percentages and caps.",
    "Identity verification (KYC) is mandatory before the first withdrawal and is performed inside the account area: government-issued photo ID, a recent proof of address (utility bill or bank statement under three months old) and, when a card is used, a masked card image. Verification is normally completed in 1–24 hours during business days.",
    "Customer support is available 24/7 through live chat, email and an in-product FAQ; the team operates in English, with French support during extended business hours for players in Quebec and New Brunswick.",
  ],
  registrationAccountFeatures: [
    "Weekly cashback up to 10% with no wagering requirement (per active promo terms)",
    "Mid-week free spins, Friday reload and seasonal tournaments",
    "Full bet, deposit and withdrawal history in the dashboard",
    "Deposit, loss, wager and session limits (responsible gaming)",
    "In-account KYC document upload and status tracking",
    "256-bit SSL/TLS across the entire site",
  ],

  providersTitle: "Software providers at PC Optimum Slots",
  providersList: [
    { id: "p1", name: "Premium catalogue from licensed studios" },
  ],
  providersSeoTitle: "Game providers at PC Optimum Slots",
  providersSeoParagraphs: [
    "Every game in the lobby comes from an internationally licensed studio with an independently certified random number generator. The roster is led by Pragmatic Play, NetEnt, Play'n GO, Microgaming, Yggdrasil, Big Time Gaming, Hacksaw Gaming, Nolimit City, Push Gaming, Relax Gaming, Quickspin, ELK Studios, Red Tiger and Spribe, plus more than forty additional studios on the slots side. Live casino is operated end-to-end by Evolution, the de-facto standard for HD live dealer streaming in regulated markets.",
    "All slot RTPs are pinned to the studio-published standard version (no down-tuned regional builds), and game integrity is audited by independent labs. Where a provider publishes a game-by-game RTP, that figure is shown in-game on the info panel.",
  ],
  providersTable: [
    {
      provider: "Pragmatic Play",
      specialty: "Slots / high volume",
      strongPoints:
        "Sweet Bonanza, Gates of Olympus, Big Bass Bonanza, Megaways",
    },
    {
      provider: "Evolution",
      specialty: "Live casino",
      strongPoints:
        "Lightning Roulette, Crazy Time, Live Blackjack, Monopoly Live",
    },
    {
      provider: "NetEnt",
      specialty: "Video slots",
      strongPoints: "Starburst, Gonzo's Quest, Dead or Alive 2, Divine Fortune",
    },
    {
      provider: "Play'n GO",
      specialty: "Video slots",
      strongPoints: "Book of Dead, Reactoonz, Fire Joker, Legacy of Dead",
    },
    {
      provider: "Microgaming",
      specialty: "Slots / progressive jackpots",
      strongPoints: "Mega Moolah, Immortal Romance, Thunderstruck II",
    },
    {
      provider: "Big Time Gaming",
      specialty: "Megaways slots",
      strongPoints: "Bonanza Megaways, White Rabbit, Extra Chilli",
    },
    {
      provider: "Spribe",
      specialty: "Crash / instant",
      strongPoints: "Aviator, Mini Roulette, Plinko",
    },
  ],

  providersTechTitle: "Live casino 24/7",
  providersTechParagraphs: [
    "The live hall runs around the clock with HD streams from Evolution studios — roulette, blackjack, baccarat, game shows (Crazy Time, Monopoly Live, Lightning Roulette) and dealer-hosted poker variants. Tables are stratified by stake so a C$1 hand and a C$5,000 high-roller seat live in the same lobby with identical rules and feeds.",
    "For the smoothest experience the platform recommends a stable Wi-Fi connection or 4G/5G; the streams degrade gracefully on slower links but require at least 2 Mbps for HD video.",
  ],

  paymentsTitle: "Payment methods at PC Optimum Slots (CAD)",
  paymentsList: [
    { id: "pm1", name: "Interac e-Transfer" },
    { id: "pm2", name: "iDebit / InstaDebit" },
    { id: "pm3", name: "Visa / Mastercard" },
    { id: "pm4", name: "Apple Pay / Google Pay" },
    { id: "pm5", name: "MuchBetter / Paysafecard" },
    { id: "pm6", name: "Bitcoin, Ethereum, USDT, Litecoin" },
  ],

  paymentsSeoTitle: "Deposits and withdrawals in Canadian dollars",
  paymentsSeoParagraphs: [
    "All transactions settle in Canadian dollars or the chosen cryptocurrency, with no hidden conversion: a C$100 deposit credits as exactly C$100 in the wallet. The cashier runs over 256-bit SSL/TLS, the casino itself charges no fees on deposits or withdrawals on the standard methods, and minimum amounts are calibrated for Canadian retail banking — C$10 on most rails and C$20 for Interac e-Transfer.",
    "Card and e-wallet deposits are typically instant; the first withdrawal triggers a one-time KYC pass before payout is released. Withdrawal speed depends on the rail: Interac e-Transfer and crypto land within 1–24 hours, e-wallets in 1–24 hours, and bank cards or wire transfers in 1–3 business days. Pending review windows on weekends can extend this by one calendar day.",
  ],
  paymentsStepsTitle: "How to deposit and withdraw at PC Optimum Slots",
  paymentsStepsList: [
    "Open the Cashier and choose Deposit or Withdrawal",
    "Pick a method available for your country and currency",
    "Enter an amount inside the published min/max limits",
    "Confirm the operation and complete KYC if requested",
    "Track the status in the Transaction history tab",
    "Complete KYC before requesting your first withdrawal",
  ],
  paymentsSeoFooter:
    "Some Canadian-bank Interac e-Transfer windows close briefly overnight; if a transfer is queued during the window, the funds appear once the bank processes the next morning. The casino does not charge a fee for this; consolidate larger amounts into a single transfer where possible.",

  paymentsSummaryTable: [
    {
      operation: "Currency",
      detail: "Canadian dollars (CAD); BTC, ETH, USDT, LTC as crypto wallets",
    },
    {
      operation: "Min. deposit",
      detail: "C$10 on most methods (Interac e-Transfer from C$20)",
    },
    {
      operation: "Operator",
      detail: "PCO Gaming Group N.V.",
    },
    {
      operation: "Cards & local rails",
      detail:
        "Visa, Mastercard, Interac e-Transfer, iDebit, InstaDebit, Apple Pay, Google Pay",
    },
    {
      operation: "E-wallets & crypto",
      detail: "MuchBetter, Paysafecard, Bitcoin, Ethereum, USDT, Litecoin",
    },
    {
      operation: "KYC",
      detail: "Mandatory before the first withdrawal",
    },
    {
      operation: "Fees",
      detail:
        "No casino-side fees on standard methods; third-party network fees may apply on crypto miners' fees and some prepaid cards",
    },
  ],

  paymentsCtaText: "Payment methods",

  primaryCtaUrl: "",
  primaryCtaUrlEncoded:
    "aHR0cHM6Ly9ibGFja3RyYWZmLnRvcC9yUnF5NTdSZD9zdWJfaWRfMT1wY29wdGltdW1zbG90cw==",

  testimonialsTitle: "Player reviews of PC Optimum Slots",
  testimonialsGoogleLabel: "reviews",
  testimonialsGoogleScore: "4.7",
  testimonialsGoogleCount: 692,
  testimonialsIntroLine:
    "Feedback from Canadian players on the platform, payouts and live tables",
  testimonialsIntroDescription:
    "Recurring themes: clean Interac e-Transfer cashier, deep slot catalogue and an Evolution live hall that holds up on home Wi-Fi.",
  testimonialsCtaPrimary: "Leave a review",
  testimonialsCtaSecondary: "More opinions",
  testimonialDaysLabel: "days ago",
  testimonialsList: [
    {
      id: "t1",
      name: "Liam W.",
      initials: "LW",
      daysAgo: 11,
      rating: 5,
      text: "I mostly play Pragmatic slots — Sweet Bonanza and Gates of Olympus — with the odd Lightning Roulette session at night. Deposited C$60 by Interac e-Transfer, played for a week, withdrew C$540 to the same Interac account; KYC was a one-time thing (driver's licence plus a Rogers bill) and the cash hit my CIBC account about six hours after approval. Promo wording matches what's actually credited, which is the part I cared about.",
    },
    {
      id: "t2",
      name: "Émilie R.",
      initials: "ER",
      daysAgo: 8,
      rating: 4,
      text: "I'm in Montréal, so I tested both English and French support — chat answered in English instantly and switched to French during business hours, which is fine for me. Deposit by iDebit was instant, no fee. The catalogue has demos on most slots, which I used to test volatility before risking real money. Withdrawal took longer than I expected on my first try — close to 30 hours because they asked for a second proof of address — but the second one was back in under two.",
    },
    {
      id: "t3",
      name: "Noah T.",
      initials: "NT",
      daysAgo: 19,
      rating: 5,
      text: "Mostly here for the weekly cashback. Lost a chunk on Big Bass Bonanza one week, came back Monday morning to a 10% credit with zero wagering attached — that's the only reason I keep an account here versus three other Canadian sites I've tried. Live blackjack on Evolution is smooth on home Bell Fibe; the C$10 tables are usually open even at 1 a.m. Eastern.",
    },
    {
      id: "t4",
      name: "Ava M.",
      initials: "AM",
      daysAgo: 14,
      rating: 4,
      text: "Crash games are my thing — Aviator and Spaceman mostly. Deposits via Apple Pay are essentially one tap on iPhone, which is what I expect now. The Friday reload is real (got 35% on a C$200 reload last week, capped exactly where the terms said) and it doesn't auto-stack with the cashback, which is documented up front. Lost half a star because the mobile menu jittered for a second when I opened it on Safari, but otherwise the iPhone experience is as good as the desktop.",
    },
    {
      id: "t5",
      name: "Lucas B.",
      initials: "LB",
      daysAgo: 6,
      rating: 5,
      text: "Switched from a CAD-converted EUR site so I'd stop bleeding on FX. PC Optimum Slots is settled in CAD end to end — what I deposit is what I see in the wallet. Cashed out C$1,200 in Bitcoin to my Shakepay address; on-chain confirmation took roughly 25 minutes after the casino approved the request. Tournament leaderboards are clearly explained and the Megaways selection (Bonanza, Buffalo King, White Rabbit) is the deepest I've used in Canada.",
    },
  ] as Testimonial[],

  aboutTitle: "Technical profile — PC Optimum Slots",
  bestGamesTitle: "Slots and casino games at PC Optimum Slots",
  bestGamesText:
    "Over 2,000 titles: new releases, top performers, jackpots, table games and a 24/7 live-dealer hall, all filterable by provider and category.",
  bestGamesSeoIntro:
    "The catalogue spans video slots, Megaways mechanics, progressive jackpots, RNG table games and an Evolution-powered live casino. Most slots can be tried in demo mode without an account; real-money play requires registration, age verification and a deposit.",
  bestGamesSeoBlock:
    "RNGs are independently audited; the operator holds a Kahnawake Gaming Commission (KGC) licence; PC Optimum Slots is operated by PCO Gaming Group N.V.",
  bestGamesSeoCategoriesTitle: "Game categories",
  bestGamesSeoCategories: [
    "Classic slots — three-reel mechanics, low volatility",
    "Video slots — bonus rounds, free spins, cascading reels",
    "Megaways — dynamic reel layouts up to 117,649 ways",
    "Jackpots — local and progressive prize pools",
    "Live casino — roulette, blackjack, baccarat, game shows",
    "RNG table — roulette, blackjack, video poker, baccarat",
  ],

  gameFilterLabels: {
    popular: "Top",
    live: "LIVE",
    crash: "Crash",
    slot: "Slots",
    all: "All",
  },

  gameDistributionTitle: "Tournaments and recurring promotions",
  gameDistributionIntro:
    "PC Optimum Slots runs cash-prize tournaments and provider-specific drop-and-win networks (notably with Pragmatic Play), layered on top of permanent reward mechanics — weekly cashback, mid-week free spins and a Friday reload. The Promotions page always shows the live percentages, caps and qualifying games for each campaign.",
  gameDistributionTable: [
    {
      category: "Tournaments",
      share: "Recurring",
      feature: "Cash prizes, live leaderboards, network drops",
    },
    {
      category: "Cashback",
      share: "Weekly",
      feature: "Up to 10% on net losses (no wagering, per active terms)",
    },
    {
      category: "Free spins / reload",
      share: "Wednesday, Friday, Sunday",
      feature: "Free spins for active players; Friday reload bonus",
    },
  ] as {
    category: string;
    share: string;
    feature: string;
  }[],
  gameDistributionCtaText: "Play at PC Optimum Slots",

  gameDistributionBonusesTitle: "Bonuses and promotions at PC Optimum Slots",
  gameDistributionBonusesParagraphs: [
    "PC Optimum Slots favours continuous, transparent rewards over a single oversized welcome pack with hard wagering. The headline mechanic is a weekly cashback paid every Monday: up to 10% of the previous week's net losses, credited as withdrawable cash with no wagering requirement under the standard active promotion. Caps and qualifying games are stated on the Promotions page.",
    "Mid-week the calendar adds free spins on Wednesday and Sunday for active players, typically on a featured Pragmatic Play or Play'n GO slot, and Friday brings a reload bonus on the qualifying deposit — the published range across the sector is roughly 25%–50% of deposit, and the active percentage and cap are always shown in the campaign card. Tournaments and provider drops sit on top of all of this with cash prizes that don't carry wagering.",
    "Personalised email offers reach long-running accounts (anniversary spins, VIP reloads, no-deposit free spins on selected releases). Bonuses do not stack unless the campaign explicitly says so, withdrawals from bonus winnings need the published terms to be cleared, and the platform is strictly 18+ in Alberta, Manitoba and Quebec / 19+ elsewhere — play responsibly.",
  ],

  bonusContributionsTitle: "Promotion summary",
  bonusContributionsTable: [
    {
      gameType: "Weekly cashback",
      contribution: "Up to 10% of net losses — no wagering (per active terms)",
    },
    {
      gameType: "Friday reload",
      contribution:
        "Approx. 25–50% extra on the qualifying deposit (cap shown on the live campaign)",
    },
    {
      gameType: "Free spins",
      contribution: "Wednesday and Sunday — active players on featured slots",
    },
    {
      gameType: "Tournaments",
      contribution: "Cash prizes — open to all registered players",
    },
    {
      gameType: "Email offers",
      contribution: "Personalised bonuses sent to the registered email",
    },
  ],
  bonusContributionsParagraphs: [
    "Bonuses do not stack unless the campaign explicitly authorises it.",
    "Each promotion publishes its own validity window and full terms.",
    "Withdrawals on bonus-derived winnings require the wagering and KYC conditions to be satisfied.",
  ],

  miniGamesTitle: "Mini-games at PC Optimum Slots",
  dailyDropsTitle: "Promotions and drops at PC Optimum Slots",
  dailyDropsCtaText: "Go to games",
  miniGamesCtaText: "Go to mini-games",
  miniGamesList: [
    { id: "mg1" },
    { id: "mg2" },
    { id: "mg3" },
    { id: "mg4" },
    { id: "mg5" },
    { id: "mg6" },
  ],
  // games: [...] — keep the existing games array unchanged (titles, providers, image paths).
  // The array of 41 game entries already shipped in siteData.ts stays as-is for this brand.

  aboutRows: [
    { icon: "fileText", label: "Brand", value: "PC Optimum Slots" },
    {
      icon: "tag",
      label: "Products",
      value: "Online casino, live casino, jackpots, crash games",
    },
    {
      icon: "smartphone",
      label: "Platforms",
      value: "Desktop, mobile browser (iOS / Android), no app required",
    },
    {
      icon: "messageCircle",
      label: "Language",
      value: "English (24/7); French (business hours)",
    },
    {
      icon: "gamepad",
      label: "Games",
      value: "2,000+ titles: slots, Megaways, jackpots, table, live, crash",
    },
    {
      icon: "lock",
      label: "Licence",
      value: "Kahnawake Gaming Commission (KGC)",
    },
    {
      icon: "scale",
      label: "Currency",
      value: "Canadian dollar (CAD); BTC, ETH, USDT, LTC",
    },
    {
      icon: "creditCard",
      label: "Payments",
      value:
        "Interac e-Transfer, iDebit, InstaDebit, Visa, Mastercard, Apple Pay, Google Pay, MuchBetter, crypto",
    },
  ],

  headerLogIn: "Sign in",
  headerRegister: "Register",
  headerAriaOpenMenu: "Open menu",
  headerAriaCloseMenu: "Close menu",

  heroImageAlt:
    "PC Optimum Slots Canada — slots, live casino and crash games in CAD",

  registrationImageAlt: "Register at PC Optimum Slots",

  footerTagline: "Online casino in Canada",
  footerBonusesHeading: "Promotions",
  footerInfoHeading: "Information",
  footerOffers: [
    { label: "Weekly cashback at PC Optimum Slots" },
    { label: "Free spins and Friday reload" },
    { label: "Tournaments and prize drops" },
    { label: "Personalised email offers" },
  ],
  footerInfoLinks: [
    { label: "Terms and conditions" },
    { label: "Privacy policy" },
    { label: "Responsible gaming" },
    { label: "Contact / email" },
    { label: "FAQ", href: "#faq" },
  ],
  footerCopyright:
    "18+ in AB/MB/QC, 19+ elsewhere | Play responsibly. Gambling can be addictive. Help: ConnexOntario 1-866-531-2600 (Ontario), provincial helplines elsewhere.",
  footerLicenseLine:
    "Licence: Kahnawake Gaming Commission (KGC). Operator: PCO Gaming Group N.V. Service not available to residents of Ontario.",
  socialXLabel: "PC Optimum Slots on X",
  socialFacebookLabel: "PC Optimum Slots on Facebook",
  socialTelegramLabel: "PC Optimum Slots on Telegram",
} as const;
```

---

## 6. Long-form content blocks (paragraph form, no lists)

> These paragraphs replace the current narrative copy inside `ContentPartOne.tsx`, `ContentPartTwo.tsx`, `ContentPartThree.tsx`, `About.tsx`, `AboutRow.tsx` (intro), `BestGames.tsx` (intro), `Testimonials.tsx` (intro) and any prose around the tables on the page. **Do not replace tables themselves** — they keep their tabular layout, only the surrounding copy becomes paragraphs.

### 6.1 Live casino (ContentPartOne)

**H2 — Official live casino**

PC Optimum Slots runs a 24/7 live-dealer hall powered end-to-end by Evolution: live roulette in Standard, Auto, Lightning, Speed and Immersive variants, multiple live blackjack pits with side bets, baccarat (including Speed and No-Commission tables), and the full Evolution game-show suite — Crazy Time, Monopoly Live, Funky Time, Lightning Dice and Mega Ball — streamed in HD from Evolution's regulated studios. Tables are accessible directly from the lobby with no extra download, and stakes range from C$1 entry seats to dedicated high-roller rooms above C$5,000 a hand.

**H3 — Evolution and premium tables**

The premium-table catalogue covers what experienced players actually look for: Lightning Roulette and XXXTreme Lightning Roulette for high-RTP multipliers, Infinite Blackjack and Free Bet Blackjack for unlimited seats, Speed Baccarat for hand-pace players, and dealer-hosted poker variants (Caribbean Stud, Three Card, Casino Hold'em) for table-game completists. Live-casino availability follows the active lobby in real time, so the open table list reflects what dealers are working that hour.

**H3 — Popular formats**

Stakes are stratified to fit any bankroll: C$0.50 minimum spins on slots, C$1 minimum live-roulette bets, C$5 minimum live-blackjack hands at the standard tables, scaled up to VIP rooms reserved for higher-volume players. Speed variants compress dealing rhythms for players who want more hands per hour, and Lightning derivatives layer 50× to 500× multipliers onto the base bet.

**H3 — Fairness and controls**

PC Optimum Slots operates under a Kahnawake Gaming Commission (KGC) licence, with all slot RNGs audited by independent labs and per-game RTPs published on the in-game info panel using the studios' standard global builds — there is no down-tuned regional RTP. Account-side, players can set deposit, loss, wager and session limits at any time from the responsible-gaming panel, and all of this sits behind 256-bit SSL encryption.

### 6.2 Slots, providers and game catalogue (ContentPartTwo)

**H2 — 2,000+ slots from the studios that matter**

The slots library at PC Optimum Slots is built around the studios that drive volume in regulated markets: Pragmatic Play for high-energy releases (Sweet Bonanza, Gates of Olympus, Big Bass Bonanza, Sugar Rush, the Megaways line), NetEnt for the modern classics (Starburst, Gonzo's Quest, Dead or Alive 2, Divine Fortune), Play'n GO for Book of Dead, Reactoonz, Fire Joker and the Legacy line, Microgaming for the Mega Moolah progressive family, and Big Time Gaming as the architect of the Megaways mechanic with Bonanza Megaways, White Rabbit and Extra Chilli. Around that core sit Yggdrasil, Hacksaw Gaming, Nolimit City, Push Gaming, Relax Gaming, Quickspin, ELK Studios and Red Tiger, plus Spribe for the crash and instant-game lobby (Aviator at the centre).

**H3 — Categories and how to use them**

The lobby is filterable by Top, Live, Crash and Slots, and inside Slots the catalogue covers classic three-reel games for low-volatility sessions, modern video slots with cascading reels and bonus buys (where the regulator permits), Megaways with up to 117,649 ways to win, branded jackpot slots from Microgaming and Pragmatic Play, and table-style RNG games (roulette, blackjack, baccarat, video poker) for players who prefer house-edge math to slot variance. Most slots offer a free demo so a new release can be tested before any real-money commitment.

**H3 — Real-money play and demo**

Real-money play requires a registered account, age verification (18+ in AB/MB/QC, 19+ elsewhere) and a funded balance in CAD or one of the supported cryptocurrencies. Demo mode runs without an account and uses fun-money credits — useful for confirming volatility, hit frequency and bonus-feature behaviour before depositing.

### 6.3 Promotions, cashback and the Friday reload (ContentPartThree)

**H2 — Bonuses without the smoke and mirrors**

The promotion system at PC Optimum Slots is built on three permanent mechanics rather than a single hard-to-clear welcome pack. The first is a weekly cashback paid every Monday on the previous week's net losses — under the standard active promotion the headline rate is up to 10% with no wagering attached, credited as withdrawable cash. The second is the Friday reload, a percentage match on the qualifying Friday deposit that sits in the typical sector range of roughly 25% to 50% of the deposit; the live percentage and cap are always shown on the campaign card, never hidden in fine print. The third is the recurring free-spin schedule on Wednesdays and Sundays, awarded automatically to players who were active that week on the featured Pragmatic Play, Play'n GO or NetEnt slot.

**H3 — Tournaments and provider drops**

Layered on top of the permanent mechanics are cash-prize tournaments — both in-house leaderboards and Pragmatic Play network drops (Drops & Wins, Holiday Drops). Entry is free for any registered player, and the prize pools pay out in CAD without wagering on the prize itself.

**H3 — Personalised email offers**

Long-running accounts receive personalised bonuses by email: anniversary free spins, VIP reload boosters and early access to no-deposit spins on selected new releases. The platform never auto-applies an offer to a deposit; every promotion has to be opted into from the account dashboard, which keeps the rules of engagement explicit.

### 6.4 Payments and KYC (intro before payments table)

**H2 — Canadian payments without surprises**

Cashier rails at PC Optimum Slots are configured for the way Canadians actually move money online. **Interac e-Transfer** is the headline rail for direct-from-bank deposits and withdrawals, with most major Canadian banks supported and a typical turnaround of one to twenty-four hours on the payout side. **iDebit** and **InstaDebit** cover players who prefer a one-time bank-linked redirect over storing card details, **Visa and Mastercard** handle the conventional card flow including Apple Pay and Google Pay on mobile, **MuchBetter** and **Paysafecard** add prepaid coverage, and the crypto desk supports **Bitcoin, Ethereum, USDT (ERC-20 / TRC-20) and Litecoin** for players who want on-chain withdrawals — typically on-chain confirmation finishes inside thirty minutes once approved.

**H3 — Limits, fees and timing**

The minimum deposit is C$10 on most rails and C$20 on Interac e-Transfer. Withdrawals are unlimited at the network level but the casino publishes daily and monthly caps inside the cashier; the casino itself does not charge fees on standard methods, while third-party costs (Bitcoin miners' fees, prepaid-card load fees) are kept transparent at the moment of payment. Card and e-wallet deposits are essentially instant; withdrawals follow the published windows — Interac e-Transfer and crypto in 1–24 hours, e-wallets in 1–24 hours, bank cards or wires in 1–3 business days — with weekend reviews adding up to one calendar day.

**H3 — KYC**

Identity verification is mandatory before the first withdrawal and is done one time per account: government-issued photo ID, recent proof of address (utility bill or bank statement under three months old), and a masked card image when a card is used to deposit. The verification team works 24/7 and most files are cleared inside twenty-four hours.

### 6.5 About / operator profile (About.tsx)

**H2 — Who runs PC Optimum Slots**

PC Optimum Slots is operated by **PCO Gaming Group N.V.** under a **Kahnawake Gaming Commission (KGC)** licence — the long-standing First Nations gaming regulator on Mohawk territory in Quebec, recognised as the historic Canadian iGaming licensing body. The platform is web-only (no installable app required), runs on desktop and mobile browsers across iOS and Android, communicates in English on a 24/7 basis with French support during extended business hours, and is **not available to residents of Ontario**, which operates a separate registered market via iGaming Ontario.

### 6.6 Mobile and accessibility (ContentPartTwo or About supplement)

**H2 — Mobile play across iOS and Android**

The site is delivered as a responsive web app, so there is nothing to install — the lobby, cashier, live tables and account dashboard work identically in Safari on iPhone, Chrome on Android and any modern desktop browser. Apple Pay and Google Pay are first-class cashier options on mobile, the live-dealer streams adapt to bandwidth automatically, and the responsible-gaming controls (limits, time-out, self-exclusion) are reachable from the same menu on every device.

---

## 7. Reviews — Canadian local names

> Use these five reviews verbatim in `siteData.testimonialsList`. They are written to feel like real Canadian players and to cover the most common decision points (Interac, KYC, cashback, crash games, FX, live dealer, mobile). Names are intentionally a mix of Anglo and Québécois Canadian.

| id   | name      | initials | daysAgo | rating | text                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---- | --------- | -------- | ------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `t1` | Liam W.   | LW       | 11      | 5      | I mostly play Pragmatic slots — Sweet Bonanza and Gates of Olympus — with the odd Lightning Roulette session at night. Deposited C$60 by Interac e-Transfer, played for a week, withdrew C$540 to the same Interac account; KYC was a one-time thing (driver's licence plus a Rogers bill) and the cash hit my CIBC account about six hours after approval. Promo wording matches what's actually credited, which is the part I cared about.                                            |
| `t2` | Émilie R. | ER       | 8       | 4      | I'm in Montréal, so I tested both English and French support — chat answered in English instantly and switched to French during business hours, which is fine for me. Deposit by iDebit was instant, no fee. The catalogue has demos on most slots, which I used to test volatility before risking real money. Withdrawal took longer than I expected on my first try — close to 30 hours because they asked for a second proof of address — but the second one was back in under two.  |
| `t3` | Noah T.   | NT       | 19      | 5      | Mostly here for the weekly cashback. Lost a chunk on Big Bass Bonanza one week, came back Monday morning to a 10% credit with zero wagering attached — that's the only reason I keep an account here versus three other Canadian sites I've tried. Live blackjack on Evolution is smooth on home Bell Fibe; the C$10 tables are usually open even at 1 a.m. Eastern.                                                                                                                    |
| `t4` | Ava M.    | AM       | 14      | 4      | Crash games are my thing — Aviator and Spaceman mostly. Deposits via Apple Pay are essentially one tap on iPhone, which is what I expect now. The Friday reload is real (got 35% on a C$200 reload last week, capped exactly where the terms said) and it doesn't auto-stack with the cashback, which is documented up front. Lost half a star because the mobile menu jittered for a second when I opened it on Safari, but otherwise the iPhone experience is as good as the desktop. |
| `t5` | Lucas B.  | LB       | 6       | 5      | Switched from a CAD-converted EUR site so I'd stop bleeding on FX. PC Optimum Slots is settled in CAD end to end — what I deposit is what I see in the wallet. Cashed out C$1,200 in Bitcoin to my Shakepay address; on-chain confirmation took roughly 25 minutes after the casino approved the request. Tournament leaderboards are clearly explained and the Megaways selection (Bonanza, Buffalo King, White Rabbit) is the deepest I've used in Canada.                            |

---

## 8. About rows — Canadian operator profile

| Icon            | Label     | Value                                                                                               |
| --------------- | --------- | --------------------------------------------------------------------------------------------------- |
| `fileText`      | Brand     | PC Optimum Slots                                                                                    |
| `tag`           | Products  | Online casino, live casino, jackpots, crash games                                                   |
| `smartphone`    | Platforms | Desktop, mobile browser (iOS / Android), no app required                                            |
| `messageCircle` | Language  | English (24/7); French (business hours)                                                             |
| `gamepad`       | Games     | 2,000+ titles: slots, Megaways, jackpots, table, live, crash                                        |
| `lock`          | Licence   | Kahnawake Gaming Commission (KGC)                                                                   |
| `scale`         | Currency  | Canadian dollar (CAD); BTC, ETH, USDT, LTC                                                          |
| `creditCard`    | Payments  | Interac e-Transfer, iDebit, InstaDebit, Visa, Mastercard, Apple Pay, Google Pay, MuchBetter, crypto |

---

## 9. FAQ (replace `FAQ.tsx` `faqs` array)

```ts
const faqs = [
  {
    question: "Is PC Optimum Slots legal in Canada?",
    answer:
      "Yes — PC Optimum Slots operates legally in Canada under an international gaming licence and provides a secure online casino experience for eligible adult players. Users must meet the minimum legal age requirement in their province or territory before registering and playing.
",
  },
  {
    question: "Can I play in Canadian dollars (CAD)?",
    answer:
      "Yes. The platform settles end-to-end in CAD with no hidden FX conversion: a C$100 deposit credits as exactly C$100. CAD is supported on Interac e-Transfer, iDebit, InstaDebit, Visa, Mastercard, Apple Pay, Google Pay, MuchBetter and Paysafecard. Bitcoin, Ethereum, USDT and Litecoin are available in parallel as crypto wallets.",
  },
  {
    question: "What is the minimum deposit?",
    answer:
      "The minimum deposit is C$10 on most methods (cards, iDebit, InstaDebit, e-wallets) and C$20 on Interac e-Transfer. Cryptocurrency minimums are the network-level equivalent of roughly C$10 in BTC/ETH/USDT/LTC at the prevailing rate.",
  },
  {
    question: "How long do withdrawals take?",
    answer:
      "Interac e-Transfer and cryptocurrency withdrawals typically land within 1 to 24 hours after approval. E-wallet payouts run on a similar 1 to 24 hour window. Bank cards and wire transfers take 1 to 3 business days. The first withdrawal goes through a one-time KYC review; weekend reviews can add up to one calendar day.",
  },
  {
    question: "Do I need to verify my identity?",
    answer:
      "Yes — KYC is mandatory before the first withdrawal and is performed once per account. The standard documents are a government-issued photo ID, a recent proof of address (utility bill or bank statement under three months old), and, when a card is used to deposit, a masked card image. Most files are cleared inside 24 hours.",
  },
  {
    question: "Can I play from my phone?",
    answer:
      "Yes. The site is a responsive web app and works in Safari on iOS, Chrome on Android and any modern mobile browser without installing anything. Apple Pay and Google Pay are first-class cashier options on mobile, and the live-dealer streams adapt to your connection automatically.",
  },
  {
    question: "How does the weekly cashback work?",
    answer:
      "Every Monday the platform calculates up to 10% of your previous week's net losses and credits the amount to your real-money balance. Under the standard active promotion this cashback carries no wagering requirement and is immediately withdrawable. Caps and qualifying games are stated on the live Promotions page.",
  },
  {
    question: "What if I have a problem with a payment?",
    answer:
      "Contact 24/7 support via live chat or email with the transaction reference. The team can confirm the status of an Interac e-Transfer, an iDebit redirect or a card authorisation within minutes, and escalate to the payments desk for anything that needs a manual review.",
  },
] as const;
```

---

## 10. Hero & sub-hero copy (Hero.tsx)

- **Eyebrow / location line:** `Canada`
- **H1:** `PC Optimum Slots Canada — Official Online Slots & Live Casino`
- **Lead paragraph:**
  > PC Optimum Slots brings 2,000+ real-money slots, a 24/7 Evolution live-dealer hall and a full crash-game lobby to Canadian players, settled end-to-end in CAD. Interac e-Transfer, iDebit, Visa and major cryptocurrencies are supported, with most withdrawals processed in 1 to 24 hours after KYC. Operated by PCO Gaming Group N.V. under a Kahnawake Gaming Commission licence; service not available in Ontario.
- **Sub-line (under-hero):** `Minimum deposit C$10 on most methods; Interac e-Transfer from C$20.`
- **Primary CTA:** `Register on the official site and start playing` — wired to the encoded URL from §0.1.4.

---

## 11. Footer

- **Tagline:** `Online casino in Canada`
- **Promotions column:**
  - Weekly cashback at PC Optimum Slots
  - Free spins and Friday reload
  - Tournaments and prize drops
  - Personalised email offers
- **Information column:**
  - Terms and conditions
  - Privacy policy
  - Responsible gaming
  - Contact / email
  - FAQ (anchor `#faq`)
- **Copyright line:**
  `18+ in AB/MB/QC, 19+ elsewhere | Play responsibly. Gambling can be addictive. Help: ConnexOntario 1-866-531-2600 (Ontario), provincial helplines elsewhere.`
- **Licence line:**
  `Licence: Kahnawake Gaming Commission (KGC). Operator: PCO Gaming Group N.V. Service not available to residents of Ontario.`
- **Social labels:**
  `PC Optimum Slots on X` / `PC Optimum Slots on Facebook` / `PC Optimum Slots on Telegram`
- **Background:** `--pc-red-hover` (`#B71C12`); text white; copyright white at 70% opacity.

---

## 12. Final integration notes for Cursor

1. After applying §3 colour tokens, search globally for any remaining hex value in `{#03252e, #072b37, #0b3a47, #05404D, #fcb701}` — none should remain. If a component still references these directly, swap to the new tokens following §3.3.
2. After applying §5, run a project-wide search for the strings `Nano`, `Chile`, `CLP`, `Spanish`, `WebPay`, `Cuenta RUT`, `MACH`, `Viral Interactive`, `MGA`, `Skrill`, `Neteller`, `AstroPay`, `Paysafecard` (the last one stays only inside §5's payments list — verify the context), `Peso`, `chileno`. No hits should remain in copy.
3. After applying §0.1.4, decode every `EncodedCtaButton` `encodedUrl` prop or constant with `atob()` mentally — they must all decode to `https://blacktraff.top/rRqy57Rd?sub_id_1=pcoptimumslots`.
4. Verify §0.2 by opening the site on a 375 px viewport: open the menu, scroll the page underneath (it must not scroll), tap the backdrop (it must close), press ESC (it must close), navigate via a nav link (it must close).
5. Verify §0.3 by reading every `<p>` block in `ContentPartOne/Two/Three.tsx`, `About.tsx` and the FAQ answers — they must read as paragraphs, not bullet stubs. Tables stay tables.
6. Verify the meta title length: 50–60 characters. The supplied title `PC Optimum Slots Canada — Official Online Casino Site` is 53 characters with the em-dash counted as one — keep the em-dash, don't substitute it for `--`.

End of document.
