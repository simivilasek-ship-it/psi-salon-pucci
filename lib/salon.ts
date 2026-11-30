/**
 * Jediný soubor s údaji od majitelky.
 * Prázdný řetězec nebo prázdné pole = na webu se ta část vůbec neukáže.
 * Nic sem nedoplňovat odhadem.
 */

export type PriceItem = {
  service: string;
  /** Text ceny přesně od Kláry, např. "450 Kč". */
  price: string;
};

export type PriceSection = {
  title: string;
  /** Poznámka pod nadpisem sekce (z letáku). */
  note?: string;
  items: PriceItem[];
};

export type BeforeAfterPair = {
  /** Cesta od kořene public/, např. "/images/pred-1.webp". */
  before: string;
  after: string;
  altBefore: string;
  altAfter: string;
};

export type ReviewItem = {
  /** Jméno přesně jako na Google. */
  name: string;
  /** Doslovný text recenze. */
  text: string;
  /** Celé číslo 1–5. */
  rating: number;
  /** Zdroj, typicky „Google“. */
  source?: string;
};

export const salon = {
  name: "Psí salon Pucci",
  owner: "Klára Zelinka, DiS",
  ico: "21618241",
  street: "náměstí Míru 69/25",
  /** Ověřené PSČ Svitav. */
  postcode: "568 02",
  city: "Svitavy",
  phoneTel: "+420722447002",
  phoneDisplay: "722\u00A0447\u00A0002",
  email: "psisalon.pucci@gmail.com",
  bookingUrl: "https://psi-salon-pucci.reservio.com",

  /**
   * Vlastní doména bez https a bez cesty, např. "psisalonpucci.cz".
   * Prázdné = web na https://simivilasek-ship-it.github.io/psi-salon-pucci/
   * Po vyplnění a pushi na main zmizí basePath /psi-salon-pucci, do out/ se zapíše CNAME
   * a kanonické URL i sitemap použijí https://tato-domena.
   */
  customDomain: "psisalonpucci.cz",

  /**
   * Úvod ceníku z letáku Kláry (listopad 2026). Prázdné = bez úvodu.
   */
  priceIntro: [
    "Cena zahrnuje kompletní péči: koupání, fénování, česání, stříhání (trimování), produkty, stříhání drápků a čištění uší/análních žláz.",
    "Ceny jsou orientační a závisí na aktuálním stavu srsti a náročnosti úpravy.",
    "Úprava psa probíhá bez přítomnosti majitele pro lepší průběh celého procesu a kontaktu mezi psem a střihačkou.",
  ] as string[],

  /**
   * Sekce ceníku z letáků Kláry (listopad 2026). Prázdné = žádná tabulka, u služeb zůstane „cena dle plemene“.
   */
  priceSections: [
    {
      title: "Cena dle plemene",
      items: [
        { service: "Čivava", price: "600–750 Kč" },
        { service: "Jorkšírský teriér, Biewer teriér", price: "800–1100 Kč" },
        { service: "Maltézský psík / Boloňský psík / Havanský psík", price: "800–1100 Kč" },
        { service: "Shih-tzu / Lhasa Apso", price: "850–1200 Kč" },
        { service: "Bichon frisé", price: "850–1300 Kč" },
        { service: "Pomeranian", price: "750–1200 Kč" },
        { service: "Pudl toy, trpasličí", price: "1000–1500 Kč" },
        { service: "Pudl střední", price: "1200–2000 Kč" },
        { service: "Pudl královský", price: "1500–2500 Kč" },
        { service: "Kavalír", price: "750–1100 Kč" },
        { service: "Maltipoo / Cavapoo / Cockapoo", price: "850–1300 Kč" },
        { service: "Labradoodle / Goldendoodle", price: "1300–1800 Kč" },
        { service: "Labrador / krátkosrstá velká plemena", price: "1100–1700 Kč" },
        { service: "Krátkosrstá malá a střední plemena", price: "700–1300 Kč" },
        {
          service: "Border kolie / Australský ovčák / Zlatý retrívr / Německý ovčák",
          price: "1200–2000 Kč",
        },
        {
          service: "Samojed / Bernský salašnický pes / Novofundlandský pes / Bernardýn",
          price: "1700–3000 Kč",
        },
      ],
    },
    {
      title: "Trimování",
      note: "Pes nesmí být minimálně 4 týdny před trimováním vykoupaný.",
      items: [{ service: "Hodinová sazba", price: "500 Kč" }],
    },
    {
      title: "Dentální hygiena",
      note: "Dentální hygiena nenahrazuje veterinární ošetření, je to pouze kosmetický efekt. Pokud pes chodí pravidelně po cca 4 měsících, je cena nižší.",
      items: [
        {
          service: "Cena dle stavu zubů, plaku a zubního kamene",
          price: "500–1500 Kč",
        },
      ],
    },
    {
      title: "Samostatné úkony",
      items: [
        { service: "Koupání + fénování (bez česání)", price: "300–1200 Kč" },
        { service: "Stříhání drápků", price: "100 Kč" },
        { service: "Čištění análních žláz", price: "100 Kč" },
        { service: "Čištění / depilace uší", price: "50 Kč" },
      ],
    },
    {
      title: "Kočky",
      items: [
        { service: "Vyčesání srsti", price: "500–900 Kč" },
        { service: "Oholení zadredované srsti", price: "500–1000 Kč" },
        {
          service: "Kompletní úprava i s koupáním (pouze pro kočky, které jsou zvyklé na koupání)",
          price: "800–1500 Kč",
        },
      ],
    },
  ] as PriceSection[],

  /**
   * Poznámky pod ceníkem z letáku. Prázdné = bez patičky.
   */
  priceNotes: [
    "Příplatek za zadredovaného nebo zablešeného psa: + 50–100 % z celkové ceny.",
  ] as string[],

  /**
   * Odkaz na profil recenzí na Google (celé https URL).
   * Prázdné = tlačítka otevřou vyhledání salonu. Číslo a texty recenzí se nevymýšlí.
   */
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ps%C3%AD%20salon%20Pucci%2C%20n%C3%A1m%C4%9Bst%C3%AD%20M%C3%ADru%2069%2F25%2C%20Svitavy",

  /**
   * Průměr a počet z Google (stav 2026-11). null = na webu jen obrysové hvězdy bez čísla.
   */
  googleRating: 5 as number | null,
  googleReviewCount: 2 as number | null,

  /**
   * Vybrané Google recenze (max 3). Prázdné = jen skóre a tlačítka.
   * Texty a jména z Google Knowledge Panel (listopad 2026).
   */
  reviews: [
    {
      name: "Marie Markova",
      source: "Google",
      rating: 5,
      text: "Paní je moc hodná a šikovná. Maxík byl vytrimován na jedničku. Pejsek i panička jsou moc spokojení. Doporučuji 🥰",
    },
    {
      name: "Anna Faltýnková",
      source: "Google",
      rating: 5,
      text: "Moc doporučuji!🤍",
    },
  ] as ReviewItem[],

  /** Celé https URL profilu. Prázdné = odkaz se neukáže. */
  instagramUrl: "https://www.instagram.com/psi_salon_pucci/",

  /** Facebook stránka salonu (ID z Google Knowledge Panel). */
  facebookUrl: "https://www.facebook.com/profile.php?id=61557338694890",

  /**
   * Číslo pro osobní WhatsApp, např. "+420722447002".
   * Prázdné = odkaz wa.me se neukáže. Kanál níže sem nepatří.
   */
  whatsappNumber: "",

  /** WhatsApp kanál od Kláry (24. 11. 2026). Prázdné = QR a odkaz se neukážou. */
  whatsappChannelUrl: "https://whatsapp.com/channel/0029VbCHGHMLSmbYkZR0zG04",

  /**
   * Farmina sleva — odkaz z QR na letáku (listopad 2026).
   * Prázdné = Farmina blok se neukáže.
   */
  farminaUrl: "https://www.farmina.com/cz/985153861QLNFQEJA/recommendation-self.html",

  /** Cesta k letáku s QR v public/. */
  farminaFlyerSrc: "/farmina-sleva.jpg",

  /**
   * Messenger. Share odkaz nepřesměruje na facebook.com/uživatelské-jméno,
   * jen na číselné ID stránky, proto tu není m.me. Odkaz vede na stejnou stránku.
   */
  messengerUrl: "https://www.facebook.com/share/14thz84UbMH/",

  /**
   * Text otevírací doby od Kláry (24. 11. 2026).
   * Prázdné = na webu zůstane „dle telefonické domluvy“.
   */
  openingHours: "pondělí až sobota, dle předchozí domluvy",

  /**
   * Dvojice fotek před a po. Prázdné = sekce se neukáže.
   * Soubory musí ležet v public/.
   */
  beforeAfterPairs: [] as BeforeAfterPair[],
};

export function isFilled(value: string): boolean {
  return value.trim().length > 0;
}

/** Ploché položky ceníku pro JSON-LD a dohledání ceny u služby. */
export function priceItems(): PriceItem[] {
  return salon.priceSections.flatMap((section) => section.items);
}

export function hasPriceList(): boolean {
  return priceItems().length > 0;
}

/** Cena u karty služby — shoda názvu položky nebo sekce. */
export function listedPriceFor(service: string): string | undefined {
  for (const section of salon.priceSections) {
    const row = section.items.find((item) => item.service === service);
    if (row && isFilled(row.price)) {
      return row.price.trim();
    }
    if (
      section.title === service ||
      service.startsWith(section.title) ||
      section.title.startsWith(service)
    ) {
      if (section.items.length === 1 && isFilled(section.items[0].price)) {
        return section.items[0].price.trim();
      }
    }
  }
  return undefined;
}

export function addressLine(): string {
  return `${salon.street}, ${salon.postcode} ${salon.city}`;
}

export function openingHoursText(): string {
  return isFilled(salon.openingHours) ? salon.openingHours.trim() : "dle telefonické domluvy";
}

export type SocialLink = { label: string; href: string };

export function socialLinks(): SocialLink[] {
  const links: SocialLink[] = [];
  if (isFilled(salon.instagramUrl)) {
    links.push({ label: "Instagram", href: salon.instagramUrl.trim() });
  }
  if (isFilled(salon.facebookUrl)) {
    links.push({ label: "Facebook", href: salon.facebookUrl.trim() });
  }
  const whatsappDigits = salon.whatsappNumber.replace(/\D/g, "");
  if (whatsappDigits) {
    links.push({ label: "WhatsApp", href: `https://wa.me/${whatsappDigits}` });
  }
  if (isFilled(salon.whatsappChannelUrl)) {
    links.push({ label: "WhatsApp kanál", href: salon.whatsappChannelUrl.trim() });
  }
  if (isFilled(salon.messengerUrl)) {
    links.push({ label: "Messenger", href: salon.messengerUrl.trim() });
  }
  return links;
}

/** Hostname bez protokolu, nebo prázdný řetězec. */
export function customDomainHost(): string {
  return salon.customDomain
    .trim()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .replace(/\.$/, "");
}
