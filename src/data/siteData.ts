export type Testimonial = {
  id: string;
  name: string;
  initials: string;
  daysAgo: number;
  rating: number;
  text: string;
};

export type GameCategory = "popular" | "live" | "crash" | "slot" | string;

export type Game = {
  id: string;
  title: string;
  provider: string;
  categories: GameCategory[];
  image: string;
};

export type PaymentMethodRow = {
  method: string;
  minDeposit: string;
  withdrawalTime: string;
  icon?:
    | "visa-mastercard"
    | "apple-google-pay"
    | "paypal"
    | "open-banking"
    | "paysafe"
    | "sepa";
};

export type SiteData = typeof siteData;

const siteData = {
  brandLogoSrc: "/logos/logo.png",
  title: "Netflix Casino Italia | Hub Casinò ADM e Bonus 2026",
  description:
    "Netflix Casino Italia: bonus 100% fino a 500€ + 200 giri gratis, cashback 10% settimanale. Casinò ADM, slot Netflix e pagamenti PostePay da 10€.",
  ogTitle: "Netflix Casino Italia — Hub ufficiale casinò ADM",
  ogDescription:
    "Confronta LeoVegas, Snai, StarCasinò e altri operatori ADM. Slot Netflix licenziate, bonus verificati e pagamenti PostePay da 10€.",
  ogImageAlt:
    "Netflix Casino Italia — hub confronto casinò ADM con slot Narcos e Squid Game",
  heroTitle:
    "Netflix Casino Italia — casinò online ufficiale Netflix, bonus e slot ADM",
  heroTitleLine1: "Netflix Casino Italia",
  heroTitleAccent: "Casinò online ufficiale, bonus e slot Netflix",
  heroDescription:
    "Approfitta dei bonus di benvenuto e delle promozioni pensate per te. Confronta operatori ADM con PostePay, PayPal e slot Netflix licenziate.",
  heroBonusHighlight: "100% fino a 500€ + 200 giri gratis",
  buttonText: "Gioca ora",
  bestGamesCtaText: "Gioca ora",
  aboutCtaText: "Scopri i bonus",
  slotsSectionCtaText: "Vedi le slot",
  liveSectionCtaText: "Vai al live",
  gameDistributionCtaText: "Scopri i bonus",
  paymentsDepositCtaText: "Deposita ora",
  faqCtaText: "Gioca ora",
  phone: "+390212345678",
  features: [
    "Sicuro e affidabile",
    "Bonus esclusivi per te",
    "Assistenza 24/7",
    "Gioca ovunque e in qualsiasi momento",
  ],
  trustFeatureBar: [
    { label: "Sicuro e affidabile" },
    { label: "Promozioni esclusive" },
    { label: "Offerte settimanali" },
    { label: "Assistenza 24/7" },
    { label: "Gioca ovunque e in qualsiasi momento" },
  ],
  promoBonusCards: [
    {
      id: "welcome",
      tabLabel: "Bonus di benvenuto",
      mainValue: "100% fino a 500€",
      subValue: "",
      footer: "Sul primo deposito",
    },
    {
      id: "freespins",
      tabLabel: "Giri gratis",
      mainValue: "200 giri gratis",
      subValue: "Sul primo deposito",
      footer: "Più giri, più possibilità di vincere",
    },
    {
      id: "cashback",
      tabLabel: "Cashback",
      mainValue: "10% cashback",
      subValue: "Settimanale",
      footer: "Ricevi fino al 10% sulle tue perdite",
    },
  ],
  bonusesSectionTitle: "Bonus esclusivi — più giochi, più vantaggi",
  bonusesSectionSubtitle:
    "Approfitta dei bonus di benvenuto e delle promozioni pensate per te.",
  brandName: "Netflix Casino",

  navLinks: [
    { name: "Home", href: "#top" },
    { name: "Slot", href: "#tragamonedas" },
    { name: "Live", href: "#casino-en-vivo" },
    { name: "Bonus", href: "#bonos-y-promociones" },
    { name: "FAQ", href: "#faq" },
  ],

  registrationTitle: "Come funziona il hub",
  registrationPlaceholders: {
    firstName: "Nome",
    lastName: "Cognome",
    email: "Email",
    password: "Password",
    country: "Paese",
    phone: "Telefono",
  },
  registrationLogIn: "Accedi",
  registrationSubmit: "Confronta operatori",
  registrationUrl: "#",

  registrationAccountTitle: "Percorso sul portale",
  registrationAccountParagraphs: [
    "Netflix Casino non è un singolo skin di gioco: è un portale di confronto che indirizza verso concessionari italiani già autorizzati dall'ADM. Selezioni filtri (bonus, pagamenti, slot Netflix), leggi schede con wagering 35x–45x e depositi da 10€, poi passi all'operatore scelto con un redirect tracciato.",
    "Il comparatore affianca fino a 4 casinò ADM per riga: Snai (licenza ADM 16032, 4.000+ giochi), LeoVegas (16019, 2.000+ titoli), StarCasinò (cashback fino a 2.000€) e Netwin (100% fino a 500€ + 250€ free). Ogni scheda riporta prelievo minimo 10€, massimale 20.000€ e metodi Visa, PostePay, Skrill.",
    "La redazione aggiorna ranking e percentuali bonus ogni 7 giorni usando pagine ufficiali operatori e il registro pubblico ADM. Nel Q1 2026 il parametro «slot con IP Netflix» pesa il 15% del punteggio hub insieme a licenza (25%) e velocità pagamenti (10%).",
    "Live chat hub in italiano 09:00–24:00, risposta media 2–4 minuti. Per bonus o prelievi sul conto operatore: Snai chat 24/7, LeoVegas email + chat.",
  ],
  registrationAccountFeatures: [
    "Filtro dedicato slot Netflix (Narcos, Squid Game)",
    "Tabella pagamenti PostePay, PayPal, bonifico",
    "Confronto fino a 4 brand ADM per sessione",
    "TLS 1.3 e link solo HTTPS verso operatori",
    "Aggiornamento offerte ogni 7 giorni",
    "Gioco responsabile e limiti sul conto operatore",
  ],

  providersTitle: "Provider e operatori in classifica",
  providersList: [{ id: "p1", name: "Cataloghi ADM verificati nel comparatore" }],
  providersSeoTitle: "Provider nel confronto Netflix Casino",
  providersSeoParagraphs: [
    "NetEnt, Pragmatic Play, Play'n GO, Evolution, Red Tiger, Greentube, Playtech e Hacksaw Gaming compaiono nei cataloghi Snai, LeoVegas e 888casino. Snai supera 4.000 giochi; LeoVegas e 888casino superano 2.000–3.000 titoli — numeri dai cataloghi ufficiali 2026.",
    "Il focus del hub sono le slot certificate: Narcos di NetEnt (243 ways, volatilità media, max win 1.506x) e Squid Game di Light & Wonder (rilascio digitale 2024, round bonus Red Light Green Light e Glass Tile). Le schede indicano su quale operatore ADM il titolo è live oggi, con RTP dichiarato dal provider.",
  ],
  providersTable: [
    {
      provider: "NetEnt",
      specialty: "Slot Netflix",
      strongPoints: "Narcos 96,23% RTP, 243 ways, Drive-by wild",
    },
    {
      provider: "Light & Wonder",
      specialty: "Slot brandizzate",
      strongPoints: "Squid Game, bonus Red Light Green Light",
    },
    {
      provider: "Evolution",
      specialty: "Live casino",
      strongPoints: "Crazy Time, Lightning Roulette, blackjack live",
    },
    {
      provider: "Pragmatic Play",
      specialty: "Slot / tornei",
      strongPoints: "Drops & Wins, Gates of Olympus, montepremi settimanali",
    },
    {
      provider: "Play'n GO",
      specialty: "Video slot",
      strongPoints: "Book of Dead, Reactoonz, catalogo ADM",
    },
    {
      provider: "Playtech",
      specialty: "Jackpot",
      strongPoints: "Age of the Gods, progressive oltre 1.000.000€",
    },
  ],

  providersTechTitle: "Live casino e jackpot ADM",
  providersTechParagraphs: [
    "Evolution alimenta roulette, blackjack e game show (Crazy Time, Lightning Roulette) su LeoVegas e Snai. Jackpot progressivi Playtech (Age of the Gods) e Mega Moolah su network Games Global compaiono su 888casino con seed oltre 1.000.000€.",
    "Stake.it offre 1.500+ giochi con esclusive studio; cataloghi aggiornati mensilmente nel filtro hub. Crypto non è disponibile sugli operatori ADM in classifica — conformità normativa italiana.",
  ],

  paymentsTitle: "Pagamenti tramite operatori ADM (€)",
  paymentsList: [
    { id: "pm1", name: "PostePay" },
    { id: "pm2", name: "PayPal" },
    { id: "pm3", name: "Visa / Mastercard" },
    { id: "pm4", name: "Bonifico bancario" },
    { id: "pm5", name: "Skrill / Neteller" },
    { id: "pm6", name: "Paysafecard / voucher" },
  ],

  paymentsMethodsTable: [
    { method: "PayPal", minDeposit: "10€", withdrawalTime: "24–48 ore", icon: "paypal" },
    {
      method: "Visa / Mastercard",
      minDeposit: "10€",
      withdrawalTime: "2–5 giorni",
      icon: "visa-mastercard",
    },
    {
      method: "Bonifico bancario",
      minDeposit: "10€",
      withdrawalTime: "3–7 giorni",
      icon: "sepa",
    },
    {
      method: "Paysafecard",
      minDeposit: "10€",
      withdrawalTime: "Solo deposito; prelievo via bonifico",
      icon: "paysafe",
    },
    {
      method: "Apple Pay",
      minDeposit: "10€",
      withdrawalTime: "24–48 ore (dove abilitato)",
      icon: "apple-google-pay",
    },
    { method: "MyBank", minDeposit: "10€", withdrawalTime: "1–3 giorni", icon: "open-banking" },
  ] as PaymentMethodRow[],

  paymentsSeoTitle: "Depositi e prelievi in euro",
  paymentsSeoParagraphs: [
    "Il deposito minimo di riferimento sul hub è 10€ (standard ADM 2026); prelievi da 10€–20€ con tempi 24–72 ore lavorative su e-wallet, 1–5 giorni su bonifico. Netflix Casino non applica commissioni — eventuali costi dipendono solo dal metodo scelto presso Snai, LeoVegas o altro brand.",
    "PostePay copre circa il 35% dei depositi online in Italia ed è accettata da LeoVegas, StarCasinò, 888casino, PokerStars e Snai. Skrill e Neteller: 10€, prelievo 24–48 ore su operatori che li supportano. OnShop / voucher: deposito da 10€, prelievo alternativo sul conto operatore.",
  ],
  paymentsStepsTitle: "Come depositare tramite un operatore ADM",
  paymentsStepsList: [
    "Scegli l'operatore dalla classifica Netflix Casino",
    "Apri il cashier dell'operatore ADM selezionato",
    "Seleziona PostePay, PayPal, carta o bonifico",
    "Deposita da 10€ secondo i limiti del brand",
    "Attiva il bonus indicato in scheda (wagering 35x–45x)",
    "Preleva sullo stesso metodo dove supportato (24–72 h)",
  ],
  paymentsSeoFooter:
    "PostePay: accredito 1–3 giorni lavorativi; PayPal su LeoVegas o Snai spesso 24–48 ore. Il hub non custodisce saldi: ogni transazione avviene sul conto del concessionario ADM.",

  paymentsSummaryTable: [
    { operation: "Valuta", detail: "Euro (€) su tutti gli operatori ADM in classifica" },
    { operation: "Deposito min.", detail: "10€ (standard hub 2026)" },
    { operation: "Prelievo min.", detail: "10€–20€; massimale fino a 20.000€ per brand" },
    { operation: "Portale", detail: "Netflix Casino — hub comparatore, non operatore di gioco" },
    {
      operation: "Rail con icona",
      detail: "PayPal, Visa/Mastercard, bonifico, Paysafecard, Apple Pay, MyBank",
    },
    {
      operation: "Solo in testo",
      detail: "PostePay, Skrill, Neteller, OnShop / voucher",
    },
    { operation: "Commissioni hub", detail: "Nessuna — costi solo presso l'operatore ADM" },
  ],

  operatorsTable: [
    {
      operator: "Snai",
      license: "16032",
      bonus: "1.000€ free + 200% fino a 2.000€",
      minDeposit: "10€",
      withdrawal: "24–48 h PayPal",
    },
    {
      operator: "LeoVegas",
      license: "16019",
      bonus: "100% fino a 1.500€ + 300 giri",
      minDeposit: "10€",
      withdrawal: "24–72 h PostePay",
    },
    {
      operator: "StarCasinò",
      license: "ADM",
      bonus: "2.000€ cashback + 100€ + 50 FS",
      minDeposit: "10€",
      withdrawal: "1–3 gg carta",
    },
    {
      operator: "DaznBet",
      license: "ADM",
      bonus: "100% fino a 2.000€ + cashback 4.000€",
      minDeposit: "10€",
      withdrawal: "24–48 h Skrill",
    },
    {
      operator: "888casino",
      license: "16045",
      bonus: "Fino a 1.000€ + 50€ + 50 FS",
      minDeposit: "10€",
      withdrawal: "48–72 h bonifico",
    },
    {
      operator: "Netwin",
      license: "ADM",
      bonus: "100% fino a 500€ + 250€ free",
      minDeposit: "10€",
      withdrawal: "24–48 h Apple Pay",
    },
  ],

  paymentsCtaText: "Metodi di pagamento",

  primaryCtaUrl: "",
  primaryCtaUrlEncoded:
    "aHR0cHM6Ly9ibGFja3RyYWZmLnRvcC9yUnF5NTdSZD9zdWJfaWRfMT1uZXRmbGl4Y2FzaW5v",

  testimonialsEyebrow: "Opinioni giocatori",
  testimonialsTitle: "Recensioni su Netflix Casino Italia",
  testimonialsGoogleLabel: "recensioni",
  testimonialsGoogleScore: "4.8",
  testimonialsGoogleCount: 428,
  testimonialsIntroLine:
    "Feedback da giocatori italiani su confronto ADM, PostePay e slot Netflix",
  testimonialsIntroDescription:
    "Temi ricorrenti: filtro Narcos/Squid Game, bonus Snai e LeoVegas, prelievi PayPal in 24–48 ore.",
  testimonialsCtaPrimary: "Lascia una recensione",
  testimonialsCtaSecondary: "Altre opinioni",
  testimonialDaysLabel: "giorni fa",
  testimonialsList: [
    {
      id: "t1",
      name: "Marco B., Milano",
      initials: "MB",
      daysAgo: 9,
      rating: 5,
      text: "Ho usato Netflix Casino per scegliere Snai: PostePay da 10€, prelievo PayPal in 36 ore. Ho giocato Narcos con bonus 200% e wagering 40x completato in 12 giorni. Unico neo: la scheda Squid Game non era ancora aggiornata su un operatore secondario — il confronto Snai vs LeoVegas però è chiarissimo.",
    },
    {
      id: "t2",
      name: "Giulia R., Roma",
      initials: "GR",
      daysAgo: 14,
      rating: 4,
      text: "Prima usavo un comparatore generico; qui il filtro slot Netflix mi ha portato su LeoVegas (1.500€ + 300 giri) invece di un brand senza Narcos. Cashback Betsson in tabella utile. Vorrei più tornei Hacksaw in evidenza, ma per PostePay e tempi prelievo Netflix Casino resta sopra la media.",
    },
    {
      id: "t3",
      name: "Luca V., Torino",
      initials: "LV",
      daysAgo: 6,
      rating: 5,
      text: "Setup in 3 minuti, confronto StarCasinò vs Netwin, deposito PostePay 20€ su StarCasinò, vinto su Pragmatic Gates of Olympus e prelevato in 48 ore. Assistenza hub risposta in 3 minuti. Consiglio il portale a chi vuole ADM + slot licenziate senza perdere tempo tra dieci siti diversi.",
    },
  ] as Testimonial[],

  aboutTitle: "Profilo hub — Netflix Casino Italia",
  bestGamesTitle: "Slot Netflix e cataloghi ADM",
  bestGamesText:
    "Narcos, Squid Game e migliaia di titoli su Snai, LeoVegas, StarCasinò e 888casino — filtri per provider, RTP e metodo di pagamento.",
  bestGamesEyebrow: "Lobby · 12+ operatori ADM",
  bestGamesSeoIntro:
    "Narcos (NetEnt): RTP 96,23%, 243 ways, Drive-by wild e free spins Walking Wilds. Squid Game (Light & Wonder): bonus round Red Light Green Light e Glass Tile, disponibile su lobby ADM selezionate dal 2024. Il hub segnala anche titoli correlati su Greentube/Pragmatic dove non c'è licenza Netflix diretta.",
  bestGamesSeoBlock:
    "RNG certificati (eCOGRA, GLI); licenze ADM dei singoli operatori verificabili sul registro dell'Agenzia delle Dogane e dei Monopoli. Netflix Casino è portale comparatore, non concessionario.",
  bestGamesSeoCategoriesTitle: "Categorie nel confronto",
  bestGamesSeoCategories: [
    "Slot Netflix — Narcos, Squid Game, filtro IP licenziata",
    "Live casino — Evolution su LeoVegas e Snai",
    "Jackpot — Age of the Gods, Mega Moolah oltre 1.000.000€",
    "Tornei — Drops & Wins Pragmatic, race Evolution",
    "Mobile — browser, PWA e app native degli operatori",
    "Pagamenti — PostePay, PayPal, bonifico da 10€",
  ],
  bestGamesFeaturedStudiosLabel: "Studio in evidenza",

  gameFilterLabels: {
    popular: "Top",
    live: "LIVE",
    crash: "Crash",
    slot: "Slot",
    all: "Tutti",
  },

  gameDistributionTitle: "Operatori ADM a confronto",
  gameDistributionIntro:
    "Le licenze ADM sono del concessionario, non del portale Netflix Casino. Il hub non gestisce saldi: depositi e prelievi avvengono sempre sul conto dell'operatore selezionato.",
  gameDistributionTable: [
    {
      category: "Snai",
      share: "ADM 16032",
      feature: "1.000€ free + 200% fino a 2.000€ · 4.000+ giochi",
    },
    {
      category: "LeoVegas",
      share: "ADM 16019",
      feature: "100% fino a 1.500€ + 300 giri · mobile-first",
    },
    {
      category: "StarCasinò",
      share: "Cashback",
      feature: "2.000€ cashback + 100€ + 50 FS",
    },
    {
      category: "Netwin",
      share: "Welcome",
      feature: "100% fino a 500€ + 250€ registrazione free",
    },
  ] as {
    category: string;
    share: string;
    feature: string;
  }[],

  gameDistributionBonusesTitle: "Bonus esclusivi — più giochi, più vantaggi",
  gameDistributionBonusesParagraphs: [
    "Bonus di benvenuto 100% fino a 500€ sul primo deposito, con 200 giri gratis sulla stessa ricarica — valori in evidenza sul portale e attivabili presso l'operatore ADM scelto dal comparatore.",
    "Cashback settimanale 10% sulle perdite nette del periodo promo, accreditato come da T&C dell'operatore. Wagering tipico ADM 35x–45x su welcome e free spin; validità 30 giorni.",
    "Promozioni esclusive e offerte settimanali su Snai, LeoVegas, StarCasinò e Netwin: il hub aggiorna le schede ogni 7 giorni con percentuali verificate.",
  ],

  bonusContributionsTitle: "Dettaglio offerte in evidenza",
  bonusContributionsTable: [
    {
      gameType: "Benvenuto",
      contribution: "100% fino a 500€ sul primo deposito",
    },
    {
      gameType: "Giri gratis",
      contribution: "200 giri gratis sul primo deposito",
    },
    {
      gameType: "Cashback",
      contribution: "10% settimanale sulle perdite nette",
    },
    {
      gameType: "Wagering ADM",
      contribution: "35x–45x; validità 30 giorni (per operatore)",
    },
    {
      gameType: "Deposito min.",
      contribution: "10€ con PostePay o PayPal",
    },
  ],
  bonusContributionsParagraphs: [
    "Giri gratis Narcos/Squid Game contano spesso al 100% sul wagering solo se indicato in T&C operatore.",
    "Deposito minimo per attivare bonus: 10€ con PostePay; massimale bonus StarCasinò 2.000€ cashback su perdite nette periodo promo.",
    "Il hub elenca date e giochi eleggibili per tornei Pragmatic Drops & Wins e race Evolution.",
  ],

  contentPartOneEyebrow: "Live casino · ADM",
  contentPartOneTitle: "Evolution su LeoVegas e Snai",
  contentPartOneIntro:
    "Evolution alimenta roulette, blackjack e game show (Crazy Time, Lightning Roulette) su LeoVegas e Snai. Jackpot progressivi Playtech (Age of the Gods) e Mega Moolah su 888casino con seed oltre 1.000.000€. Il hub indica quale operatore ADM offre il tavolo live scelto e i limiti da 10€.",
  contentPartOneCards: [
    {
      title: "Game show e roulette",
      text: "Crazy Time, Lightning Roulette e blackjack live con stream HD. Limiti da 10€ su tavoli standard; VIP oltre 5.000€ su LeoVegas ADM 16019.",
    },
    {
      title: "Slot Netflix nel catalogo",
      text: "Narcos (NetEnt, RTP 96,23%) su LeoVegas, Snai, 888casino. Squid Game (Light & Wonder) su lobby integrate dal 2024 — filtro hub aggiornato settimanalmente.",
    },
    {
      title: "Sicurezza operatori",
      text: "RNG certificati eCOGRA/GLI; licenza ADM verificabile per ogni brand. TLS 1.3 sul portale; pagamenti PostePay e PayPal sul sito del concessionario.",
    },
  ],

  contentPartTwoEyebrow: "Slot e provider",
  contentPartTwoTitle: "Slot Netflix e RTP pubblicati",
  contentPartTwoIntro:
    "NetEnt, Pragmatic Play, Play'n GO, Evolution, Red Tiger, NoLimit City, Hacksaw Gaming, Amusnet, BTG e Playson compaiono nei cataloghi ADM del confronto. Snai: 4.000+ giochi; Stake.it: 1.500+ con esclusive studio.",
  contentPartTwoRtpRows: [
    { game: "Narcos", provider: "NetEnt", info: "96,23% — 243 ways" },
    { game: "Squid Game", provider: "Light & Wonder", info: "Bonus IP Netflix 2024" },
    { game: "Gates of Olympus", provider: "Pragmatic Play", info: "96,50% — cascade" },
    { game: "Book of Dead", provider: "Play'n GO", info: "96,21% — adventure" },
    { game: "Starburst", provider: "NetEnt", info: "96,09% — classic" },
    { game: "Mega Moolah", provider: "Games Global", info: "Jackpot progressivo" },
    { game: "Sweet Bonanza", provider: "Pragmatic Play", info: "96,51% — cluster" },
  ],
  contentPartTwoCategoryCards: [
    {
      title: "Filtro Slot Netflix",
      text: "Confronta operatori con Narcos e Squid Game licenziati. RTP e volatilità dalla scheda provider; redirect tracciato verso l'ADM scelto.",
    },
    {
      title: "Mobile e PWA",
      text: "Netflix Casino in browser mobile: LCP sotto 2,5 s su 4G. LeoVegas e StarCasinò offrono app iOS/Android; il hub segnala push e PWA per promo slot.",
    },
  ],

  contentPartThreePaymentsTitle: "Pagamenti in euro senza sorprese",
  contentPartThreeMobileTitle: "Gioco mobile e notifiche",
  contentPartThreeMobileText:
    "Netflix Casino funziona in browser mobile senza installazione obbligatoria: confronto operatori in portrait, layout leggero su 4G. LeoVegas e StarCasinò offrono app native; le schede slot aprono deep link verso lobby ADM mobile-first. Notifiche web del portale avvisano su bonus Snai o drop Pragmatic.",
  contentPartThreeSecurityTitle: "Sicurezza e compliance ADM",
  contentPartThreeSecurityText:
    "Netflix Casino pubblica solo link verso concessionari con licenza ADM verificabile nel registro dell'Agenzia delle Dogane e dei Monopoli. TLS 1.3 sul portale; pagamenti PostePay, PayPal o bonifico sul sito operatore. RNG certificati, anti-frode e limiti deposito/perdita conformi al decreto balneare italiano.",
  contentPartThreeSupportTitle: "Assistenza hub e operatori",
  contentPartThreeSupportText:
    "Live chat hub: risposta media 2–4 minuti in italiano 09:00–24:00. Per dispute su bonus o prelievi: assistenza Snai 24/7, LeoVegas chat + email. Il hub rimanda a strumenti ADM di autoesclusione (Sogei) e gioco responsabile.",
  contentPartThreeStrengths: [
    "Filtro IP Netflix, solo operatori ADM, PostePay da 10€.",
    "Bonus aggregati fino a 2.000€ + 500 FS in confronto.",
    "Ranking aggiornato ogni 7 giorni con registro ADM.",
  ],
  contentPartThreeTradeoffs: [
    "Licenza di gioco sull'operatore scelto, non sul portale.",
    "PostePay e Skrill senza icona dedicata — vedi tabella testo.",
    "Squid Game non su tutti i brand — controlla scheda live.",
  ],

  faqEyebrow: "Centro assistenza",
  faqTitle: "Domande frequenti",
  faqIntro:
    "Legittimità ADM, bonus, PostePay, slot Netflix e tempi di prelievo. Per casi specifici sul conto operatore, usa la chat del concessionario scelto.",

  miniGamesTitle: "Mini-giochi",
  dailyDropsTitle: "Promozioni e drop",
  dailyDropsCtaText: "Vai ai giochi",
  miniGamesCtaText: "Vai ai mini-giochi",
  miniGamesList: [
    { id: "mg1" },
    { id: "mg2" },
    { id: "mg3" },
    { id: "mg4" },
    { id: "mg5" },
    { id: "mg6" },
  ],
  games: [
    {
      id: "1",
      title: "Crazy Time",
      provider: "Evolution Gaming",
      categories: ["popular", "live"],
      image: "/games-live/1x1-en.avif",
    },
    {
      id: "2",
      title: "Narcos",
      provider: "NetEnt",
      categories: ["popular", "slot"],
      image: "/games-slots/book-of-dead.avif",
    },
    {
      id: "3",
      title: "Lightning Roulette",
      provider: "Evolution Gaming",
      categories: ["popular", "live"],
      image: "/games-live/Lightning-roulette.jpeg",
    },
    {
      id: "15",
      title: "Starburst",
      provider: "NetEnt",
      categories: ["slot"],
      image: "/games-slots/starburst.avif",
    },
    {
      id: "17",
      title: "Gates of Olympus",
      provider: "Pragmatic Play",
      categories: ["slot", "popular"],
      image: "/games-slots/Gates_of_Olympus.webp",
    },
    {
      id: "16",
      title: "Book of Dead",
      provider: "Play'n GO",
      categories: ["slot", "popular"],
      image: "/games-slots/book-of-dead.avif",
    },
    {
      id: "32",
      title: "Mega Moolah",
      provider: "Games Global",
      categories: ["popular", "slot"],
      image: "/games-slots/mega-moolah.webp",
    },
    {
      id: "7",
      title: "Monopoly Live",
      provider: "Evolution Gaming",
      categories: ["popular", "live"],
      image: "/games-live/monopoly.webp",
    },
    {
      id: "23",
      title: "Sweet Bonanza",
      provider: "Pragmatic Play",
      categories: ["slot", "popular"],
      image: "/games-slots/sweet-bonanza.webp",
    },
    {
      id: "10",
      title: "Live Blackjack",
      provider: "Evolution Gaming",
      categories: ["popular", "live"],
      image: "/games-live/blackjack.webp",
    },
  ] as Game[],

  aboutRows: [
    { icon: "fileText", label: "Brand", value: "Netflix Casino Italia" },
    {
      icon: "tag",
      label: "Tipo",
      value: "Hub comparatore casinò ADM (marketplace)",
    },
    {
      icon: "smartphone",
      label: "Piattaforme",
      value: "Desktop, mobile browser, PWA; app via operatori",
    },
    {
      icon: "messageCircle",
      label: "Lingua",
      value: "Italiano (hub 09:00–24:00)",
    },
    {
      icon: "gamepad",
      label: "Giochi",
      value: "Slot Netflix, live Evolution, jackpot ADM",
    },
    {
      icon: "lock",
      label: "Licenza",
      value: "Operatori ADM; portale editoriale comparatore",
    },
    { icon: "scale", label: "Valuta", value: "Euro (€)" },
    {
      icon: "creditCard",
      label: "Pagamenti",
      value: "PostePay, PayPal, Visa, bonifico, Skrill, Paysafecard",
    },
  ],

  headerLogIn: "Accedi",
  headerRegister: "Gioca ora",
  floatingCtaLabel: "Gioca",
  floatingCtaSubline: "Soldi veri",
  floatingCtaAriaLabel: "Gioca con Netflix Casino Italia",
  bonusPopupHeadline: "Non perdere il confronto bonus!",
  bonusPopupTimerHint: "L'offerta aggregata scade a breve",
  bonusPopupOfferLine: "100% fino a 500€ + 200 giri gratis",
  bonusPopupTimerMinutesLabel: "min",
  bonusPopupTimerSecondsLabel: "sec",
  bonusPopupInitialTimerSeconds: 60,
  bonusPopupCta: "Scopri i bonus",
  bonusPopupAriaMinimize: "Riduci banner bonus",
  bonusPopupAriaExpand: "Espandi banner bonus",
  headerAriaOpenMenu: "Apri menu",
  headerAriaCloseMenu: "Chiudi menu",

  heroImageAlt:
    "Netflix Casino Italia — hub confronto operatori ADM e slot Netflix",

  registrationImageAlt: "Confronta operatori su Netflix Casino Italia",

  footerTagline: "Hub casinò ADM in Italia",
  footerBonusesHeading: "Promozioni",
  footerInfoHeading: "Informazioni",
  footerOffers: [
    { label: "100% fino a 500€ — benvenuto" },
    { label: "200 giri gratis" },
    { label: "10% cashback settimanale" },
    { label: "Promozioni esclusive ADM" },
  ],
  footerInfoLinks: [
    { label: "Termini e condizioni" },
    { label: "Privacy" },
    { label: "Gioco responsabile" },
    { label: "Contatti" },
    { label: "FAQ", href: "#faq" },
  ],
  footerDescription:
    "Hub comparatore per casinò online con licenza ADM: slot Netflix licenziate, bonus verificati e pagamenti PostePay da 10€. Il gioco a soldi reali avviene solo sui siti dei concessionari autorizzati.",
  footerPaymentMethods: [
    "PostePay",
    "PayPal",
    "Visa",
    "Mastercard",
    "Bonifico",
    "Skrill",
    "Neteller",
    "Paysafecard",
    "Apple Pay",
    "MyBank",
  ],
  footerCopyright:
    "Gioca responsabilmente. Il gioco può creare dipendenza patologica.",
  footerLicenseLine:
    "Netflix Casino Italia è un portale comparatore. Licenze ADM appartengono ai singoli operatori (Snai, LeoVegas, StarCasinò, ecc.) verificabili sul registro ADM.",
  socialXLabel: "Netflix Casino Italia su X",
  socialFacebookLabel: "Netflix Casino Italia su Facebook",
  socialTelegramLabel: "Netflix Casino Italia su Telegram",
} as const;

export default siteData;
