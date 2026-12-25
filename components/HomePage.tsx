import type { ReactNode } from "react";
import { Photo } from "@/components/Photo";
import { SectionDivider } from "@/components/SectionDivider";
import {
  about,
  beforeVisit,
  BOOKING_URL,
  certificates,
  CITY,
  depositIntro,
  depositRules,
  EMAIL,
  gallery,
  OWNER,
  PHONE_DISPLAY,
  PHONE_TEL,
  services,
  servicesIntro,
  STREET,
} from "@/lib/content";
import { faq } from "@/lib/faq";
import imageManifest from "@/lib/image-manifest.json";
import { withBase } from "@/lib/paths";
import { hasPriceList, isFilled, openingHoursText, salon, socialLinks } from "@/lib/salon";

const mapQuery = encodeURIComponent(`${STREET}, ${salon.postcode} ${CITY}`);
const MAP_URL = `https://mapy.cz/zakladni?q=${mapQuery}`;
const MAP_EMBED = `https://maps.google.com/maps?q=${mapQuery}&z=16&hl=cs&output=embed`;
const googleReviewsHref = isFilled(salon.googleReviewsUrl)
  ? salon.googleReviewsUrl.trim()
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Psí salon Pucci, ${STREET}, ${CITY}`)}`;
const googleRating =
  salon.googleRating !== null &&
  Number.isFinite(salon.googleRating) &&
  salon.googleRating >= 1 &&
  salon.googleRating <= 5
    ? salon.googleRating
    : null;
const googleReviewCount =
  salon.googleReviewCount !== null &&
  Number.isInteger(salon.googleReviewCount) &&
  salon.googleReviewCount > 0
    ? salon.googleReviewCount
    : null;

function reviewCountLabel(count: number) {
  if (count === 1) return "1 recenze";
  if (count >= 2 && count <= 4) return `${count} recenze`;
  return `${count} recenzí`;
}

const reviewCards = salon.reviews
  .filter(
    (item) =>
      item.name.trim() &&
      item.text.trim() &&
      Number.isFinite(item.rating) &&
      item.rating >= 1 &&
      item.rating <= 5,
  )
  .slice(0, 3)
  .map((item) => ({
    name: item.name.trim(),
    text: item.text.trim(),
    source: (item.source ?? "Google").trim() || "Google",
    rating: Math.round(item.rating),
  }));

const heroFacts = [
  { value: "Psi všech plemen", label: "i kočky" },
  { value: "Objednání", label: "Reservio nebo telefon" },
] as const;

const hasBeforeAfter = salon.beforeAfterPairs.length > 0;

const socialValue: Record<string, string> = {
  Instagram: "psi_salon_pucci",
  Facebook: "Psí salon Pucci",
  WhatsApp: PHONE_DISPLAY,
  "WhatsApp kanál": "Tipy a volné termíny",
  Messenger: "Napsat zprávu",
};

function socialIcon(label: string) {
  if (label === "Instagram") return <IconInstagram />;
  if (label === "Facebook") return <IconFacebook />;
  if (label === "WhatsApp" || label === "WhatsApp kanál") return <IconWhatsApp />;
  if (label === "Messenger") return <IconMessenger />;
  return <IconMail />;
}

export function HomePage() {
  const hoursValue = openingHoursText();
  const contactSocials = socialLinks();

  return (
    <main id="obsah" tabIndex={-1}>
      <section className="hero" id="uvod" aria-labelledby="hero-heading">
        <div className="hero-media">
          <Photo
            name="hero"
            alt="Australský ovčák po úpravě v Psím salonu Pucci"
            sizes="(min-width: 1921px) 64vw, (min-width: 1024px) 55vw, 100vw"
            className="hero-photo"
            priority
          />
        </div>
        <div className="hero-shell">
          <div className="hero-copy">
            <p className="kicker hero-kicker hero-enter hero-enter-1">
              {STREET} · {CITY}
            </p>
            <h1 id="hero-heading" className="hero-enter hero-enter-2">
              Stříhání a&nbsp;úprava psů ve&nbsp;Svitavách
            </h1>
            <p className="hero-sub hero-enter hero-enter-3">
              Místo, kde je péče o&nbsp;vaše mazlíčky radostí. „Protože každý pes si zaslouží hvězdnou péči.“
            </p>
            <div className="actions hero-enter hero-enter-4">
              <a className="btn btn-solid" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Rezervovat termín
              </a>
              <a className="btn btn-outline hero-call" href={`tel:${PHONE_TEL}`}>
                Zavolat {PHONE_DISPLAY}
              </a>
            </div>
            <ul className="hero-facts hero-enter hero-enter-5" aria-label="Základní informace">
              {heroFacts.map((item) => (
                <li key={item.value}>
                  <span className="hero-tick" aria-hidden="true">
                    ✓
                  </span>
                  <span>
                    {item.value}
                    <span className="hero-fact-label"> · {item.label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {hasPriceList() ? (
        <section className="section" id="cenik" aria-labelledby="cenik-heading">
          <span id="sluzby" hidden />
          <div className="wrap">
            <SectionHead id="cenik-heading" kicker="Nabídka" title="Ceník" center>
              {salon.priceIntro.filter(isFilled).length > 0 ? (
                <div className="price-intro">
                  <p>{salon.priceIntro.filter(isFilled)[0]}</p>
                  {salon.priceIntro.filter(isFilled).length > 1 ? (
                    <details className="price-intro-more">
                      <summary>Podmínky a průběh</summary>
                      {salon.priceIntro
                        .filter(isFilled)
                        .slice(1)
                        .map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                    </details>
                  ) : null}
                </div>
              ) : (
                <p>{servicesIntro}</p>
              )}
            </SectionHead>
            <div className="price-wrap">
              <div className="price-list-stack">
                {salon.priceSections.map((section) => {
                  if (section.items.length === 0) return null;
                  const detail = serviceDetailFor(section.title);
                  const hint = sectionPriceHint(section);
                  return (
                    <details key={section.title} className="price-item">
                      <summary>
                        <span className="price-item-title">{section.title}</span>
                        {hint ? <span className="price-item-hint">{hint}</span> : null}
                        <span className="price-item-icon" aria-hidden="true" />
                      </summary>
                      <div className="price-item-body">
                        <div className="price-item-inner">
                          {section.note && isFilled(section.note) ? (
                            <p className="price-section-note">{section.note}</p>
                          ) : null}
                          <dl className="price-list">
                            {section.items.map((row) => (
                              <div key={row.service} className="price-row">
                                <dt>{row.service}</dt>
                                <dd>{row.price}</dd>
                              </div>
                            ))}
                          </dl>
                          {detail ? (
                            <div className="price-item-detail">
                              <p>{detail.text}</p>
                              {"note" in detail && detail.note ? <p>{detail.note}</p> : null}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </details>
                  );
                })}
              </div>
              {salon.priceNotes.filter(isFilled).length > 0 ? (
                <aside className="price-notes" aria-label="Poznámka k ceníku">
                  {salon.priceNotes.filter(isFilled).map((note) => (
                    <p key={note}>
                      <span className="price-notes-label">Poznámka</span>
                      {note}
                    </p>
                  ))}
                </aside>
              ) : null}
            </div>
            <div className="services-cta">
              <a className="btn btn-solid" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Rezervovat termín
              </a>
            </div>
          </div>
        </section>
      ) : (
        <section className="section" id="sluzby" aria-labelledby="sluzby-heading">
          <div className="wrap">
            <SectionHead id="sluzby-heading" kicker="Nabídka" title="Služby" center>
              <p>{servicesIntro}</p>
            </SectionHead>
            <p className="services-rate">Cena dle plemene.</p>
            <ul className="service-grid">
              {services.map((item) => {
                const wide = "wide" in item && item.wide;
                return (
                  <li key={item.title} className={wide ? "is-wide" : undefined}>
                    <article className="service-card">
                      <div className="service-card-top">
                        <div className="service-card-title">
                          <h3>{item.title}</h3>
                        </div>
                        <p className="service-card-desc">{item.text}</p>
                      </div>
                      {"note" in item && item.note ? (
                        <div className="service-card-foot">
                          <details className="service-more">
                            <summary>
                              Více informací
                              <span aria-hidden="true">↓</span>
                            </summary>
                            <p className="note">{item.note}</p>
                          </details>
                        </div>
                      ) : null}
                    </article>
                  </li>
                );
              })}
            </ul>
            <div className="services-cta">
              <a className="btn btn-solid" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Rezervovat termín
              </a>
            </div>
          </div>
        </section>
      )}

      <SectionDivider from="bg" to="alt" />

      <section className="section section-alt" id="galerie" aria-labelledby="galerie-heading">
        <div className="wrap">
          <SectionHead id="galerie-heading" kicker="Ukázky" title="Před a po" center />
          <div className="gallery" id="galerie-grid" data-gallery>
            {gallery.map((item) => (
              <figure key={item.name}>
                <Photo
                  name={item.name}
                  alt={item.alt}
                  sizes="(max-width: 719px) calc(100vw - 32px), 540px"
                />
              </figure>
            ))}
          </div>
          <p className="gallery-expand">
            <button
              type="button"
              className="btn btn-outline"
              data-gallery-toggle
              aria-expanded="false"
              aria-controls="galerie-grid"
            >
              Více
            </button>
          </p>
        </div>
      </section>

      {hasBeforeAfter ? (
        <section className="section section-alt" id="pred-po" aria-labelledby="pred-po-heading">
          <div className="wrap">
            <SectionHead id="pred-po-heading" kicker="Výsledek" title="Před a po" center />
            <ul className="before-after">
              {salon.beforeAfterPairs.map((pair) => (
                <li key={`${pair.before}-${pair.after}`}>
                  <figure className="before-after-pair">
                    <div className="before-after-shots">
                      <div>
                        <img
                          src={withBase(pair.before.startsWith("/") ? pair.before : `/${pair.before}`)}
                          alt={pair.altBefore}
                          loading="lazy"
                        />
                        <p className="before-after-label">Před</p>
                      </div>
                      <div>
                        <img
                          src={withBase(pair.after.startsWith("/") ? pair.after : `/${pair.after}`)}
                          alt={pair.altAfter}
                          loading="lazy"
                        />
                        <p className="before-after-label">Po</p>
                      </div>
                    </div>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <SectionDivider from="alt" to="brand" />

      <section className="section section-brand" id="o-mne" aria-labelledby="about-heading">
        <div className="wrap about">
          <Photo
            name="portrait"
            className="portrait"
            alt="Klára Zelinka, zakladatelka Psího salonu Pucci, se svými mazlíčky"
            sizes="(max-width: 800px) calc(100vw - 40px), 560px"
          />
          <div>
            <SectionHead id="about-heading" kicker="O mně" title="Jmenuji se Klára" />
            {about.map((paragraph) => (
              <p key={paragraph} className="about-copy">
                {paragraph}
              </p>
            ))}
            <div className="about-seminars-intro" data-seminars>
              <p className="about-certs-title">Absolvované semináře</p>
              <button
                type="button"
                className="about-seminars-more"
                data-seminars-toggle
                aria-expanded="false"
                aria-controls="seminare-galerie"
              >
                Více
              </button>
            </div>
          </div>
        </div>

        <div
          className="about-seminars-panel"
          id="seminare-galerie"
          data-seminars-panel
          hidden
        >
          <div
            className="cert-fan"
            data-cert-fan
            data-start="2"
            role="region"
            aria-roledescription="karusel"
            aria-label="Galerie absolvovaných seminářů"
            tabIndex={0}
          >
            <div className="cert-fan-stage" data-cert-stage>
              {certificates.map((item, index) => {
                const variant = imageManifest[item.name].variants.at(-1)!;
                return (
                  <button
                    key={item.name}
                    type="button"
                    className="cert-fan-card"
                    data-cert-card
                    data-index={index}
                    data-full={withBase(`/images/${item.name}-full.webp`)}
                    data-alt={item.alt}
                    aria-label={item.alt}
                    style={{ aspectRatio: `${variant.width} / ${variant.height}` }}
                  >
                    <Photo name={item.name} alt={item.alt} sizes="(max-width: 640px) 70vw, 420px" />
                  </button>
                );
              })}
            </div>
            <div className="cert-fan-nav">
              <button type="button" className="cert-fan-btn" data-cert-prev aria-label="Předchozí osvědčení">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 6l-6 6 6 6"
                  />
                </svg>
              </button>
              <p className="cert-fan-counter" data-cert-counter aria-live="polite">
                3 / {certificates.length}
              </p>
              <button type="button" className="cert-fan-btn" data-cert-next aria-label="Další osvědčení">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 6l6 6-6 6"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="cert-lightbox" data-cert-lightbox hidden>
        <button type="button" className="cert-lightbox-close" data-cert-lightbox-close aria-label="Zavřít">
          ×
        </button>
      </div>

      <SectionDivider from="brand" to="bg" flip />

      <section className="section" id="recenze" aria-labelledby="recenze-heading">
        <div className="wrap">
          <SectionHead id="recenze-heading" kicker="Google" title="Recenze" center>
            <p>Hodnocení přímo z Google — otevřete si celé recenze tam.</p>
          </SectionHead>
          <div className="reviews">
            {googleRating !== null ? (
              <>
                <p
                  className="review-stars"
                  aria-label={`${googleRating.toLocaleString("cs-CZ", { maximumFractionDigits: 1 })} z 5 hvězdiček`}
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <svg key={index} viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill={index < Math.round(googleRating) ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth={index < Math.round(googleRating) ? "0" : "1.5"}
                        strokeLinejoin="round"
                        d="M12 2.6l2.84 5.97 6.56.86-4.8 4.55 1.2 6.5L12 17.27 6.2 20.48l1.2-6.5-4.8-4.55 6.56-.86z"
                      />
                    </svg>
                  ))}
                </p>
                <p className="reviews-score" aria-hidden="true">
                  {googleRating.toLocaleString("cs-CZ", {
                    minimumFractionDigits: googleRating % 1 === 0 ? 0 : 1,
                    maximumFractionDigits: 1,
                  })}
                </p>
                <p className="reviews-note">
                  {googleReviewCount !== null
                    ? `na základě ${reviewCountLabel(googleReviewCount)} na Google`
                    : "průměrné hodnocení na Google"}
                </p>
              </>
            ) : (
              <p className="review-stars" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => (
                  <svg key={index} viewBox="0 0 24 24">
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                      d="M12 2.6l2.84 5.97 6.56.86-4.8 4.55 1.2 6.5L12 17.27 6.2 20.48l1.2-6.5-4.8-4.55 6.56-.86z"
                    />
                  </svg>
                ))}
              </p>
            )}

            {reviewCards.length > 0 ? (
              <ul
                className={`review-grid${reviewCards.length === 1 ? " is-one" : reviewCards.length === 2 ? " is-two" : ""}`}
                aria-label="Recenze z Google"
              >
                {reviewCards.map((review) => (
                  <li key={`${review.name}-${review.text}`}>
                    <article className="review-card">
                      <div className="review-card-top">
                        <div>
                          <h3>{review.name}</h3>
                          <p
                            className="review-card-stars"
                            aria-label={`${review.rating} z 5 hvězdiček`}
                          >
                            {Array.from({ length: 5 }, (_, index) => (
                              <svg key={index} viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                  fill={index < review.rating ? "currentColor" : "none"}
                                  stroke="currentColor"
                                  strokeWidth={index < review.rating ? "0" : "1.5"}
                                  strokeLinejoin="round"
                                  d="M12 2.6l2.84 5.97 6.56.86-4.8 4.55 1.2 6.5L12 17.27 6.2 20.48l1.2-6.5-4.8-4.55 6.56-.86z"
                                />
                              </svg>
                            ))}
                          </p>
                        </div>
                        <span className="review-card-source">{review.source}</span>
                      </div>
                      <p className="review-card-text">{review.text}</p>
                    </article>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="reviews-actions">
              <a className="btn btn-solid" href={googleReviewsHref} target="_blank" rel="noopener noreferrer">
                Číst na Google
              </a>
              <a className="btn btn-outline" href={googleReviewsHref} target="_blank" rel="noopener noreferrer">
                Napsat recenzi
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-heading">
        <div className="wrap faq-wrap">
          <SectionHead id="faq-heading" kicker="FAQ" title="Časté otázky" center />
          <div className="faq-list">
            {faq.map((item, index) => (
              <details key={item.question} className="faq-item" open={index === 0 || undefined}>
                <summary>
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true" />
                </summary>
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
          <div className="faq-cta">
            <p className="faq-cta-title">Nenašli jste odpověď?</p>
            <div className="actions">
              <a className="btn btn-solid" href={`tel:${PHONE_TEL}`}>
                Zavolat
              </a>
              <a className="btn btn-outline" href={`mailto:${EMAIL}`}>
                Napsat e-mail
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="pred-navstevou" aria-labelledby="pred-navstevou-heading">
        <div className="wrap">
          <SectionHead id="pred-navstevou-heading" kicker="Než přijdete" title="Před návštěvou salonu" />
          <ul className="rules">
            {beforeVisit.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="booking-line">
            Objednat se můžete{" "}
            <a href={`tel:${PHONE_TEL}`}>telefonicky</a> nebo přes{" "}
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Reservio
            </a>
            . Další kontakty jsou v&nbsp;sekci Kontakt.
          </p>
        </div>
      </section>

      <section className="section" id="zaloha" aria-labelledby="zaloha-heading">
        <div className="wrap">
          <SectionHead id="zaloha-heading" kicker="Noví klienti" title="Záloha na termín pro nové klienty" />
          <p className="rules-lead">{depositIntro}</p>
          <ul className="rules">
            {depositRules.map((rule) => (
              <li key={rule.title}>
                <strong>{rule.title}.</strong> {rule.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="kontakt" aria-labelledby="kontakt-heading">
        <div className="wrap contact">
          <div>
            <SectionHead id="kontakt-heading" kicker={CITY} title="Kontakt" />
            <div className="contact-list">
              <ContactCard href={`tel:${PHONE_TEL}`} icon={<IconPhone />} label="Telefon" value={PHONE_DISPLAY} />
              <ContactCard href={`mailto:${EMAIL}`} icon={<IconMail />} label="E-mail" value={EMAIL} />
              <ContactCard icon={<IconPin />} label="Adresa" value={`${STREET}, ${salon.postcode} ${CITY}`} />
              <ContactCard icon={<IconClock />} label="Otevírací doba" value={hoursValue} />
              <ContactCard href={BOOKING_URL} icon={<IconCalendar />} label="Online rezervace" value="Reservio" external />
              {contactSocials.map((link) => (
                <ContactCard
                  key={link.label}
                  href={link.href}
                  icon={socialIcon(link.label)}
                  label={link.label}
                  value={socialValue[link.label] ?? link.label}
                  external
                />
              ))}
            </div>
            <p className="owner">{OWNER}</p>
            {isFilled(salon.whatsappChannelUrl) ? (
              <figure className="channel-qr">
                <a href={salon.whatsappChannelUrl} target="_blank" rel="noopener noreferrer">
                  <img
                    src={withBase("/whatsapp-kanal-qr.jpg")}
                    alt="QR kód na WhatsApp kanál Psí salon Pucci"
                    width={992}
                    height={1056}
                  />
                </a>
                <figcaption>
                  <a href={salon.whatsappChannelUrl} target="_blank" rel="noopener noreferrer">
                    Přidejte se na WhatsApp kanál pro tipy, akce a&nbsp;volné termíny
                  </a>
                </figcaption>
              </figure>
            ) : null}
            {isFilled(salon.farminaUrl) && isFilled(salon.farminaFlyerSrc) ? (
              <figure className="channel-qr farmina-qr">
                <a href={salon.farminaUrl.trim()} target="_blank" rel="noopener noreferrer">
                  <img
                    src={withBase(salon.farminaFlyerSrc.trim())}
                    alt="Farmina N&D — načti kód, získej slevu a nakup výhodněji. Psí salon Pucci"
                    width={768}
                    height={1024}
                  />
                </a>
                <figcaption>
                  <a href={salon.farminaUrl.trim()} target="_blank" rel="noopener noreferrer">
                    Farmina N&amp;D — načti kód, získej slevu a&nbsp;nakup výhodněji
                  </a>
                </figcaption>
              </figure>
            ) : null}
          </div>
          <div className="mapbox">
            <iframe
              title={`Mapa: ${STREET}, ${CITY}`}
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a className="map-link" href={MAP_URL} target="_blank" rel="noopener noreferrer">
              Otevřít v Mapách.cz
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <SectionDivider from="bg" to="brand" />
    </main>
  );
}

function serviceDetailFor(sectionTitle: string) {
  return services.find(
    (item) => item.title === sectionTitle || item.title.startsWith(sectionTitle),
  );
}

function sectionPriceHint(section: (typeof salon.priceSections)[number]): string | undefined {
  if (section.items.length === 1) {
    return isFilled(section.items[0].price) ? section.items[0].price.trim() : undefined;
  }
  const lows = section.items
    .map((item) => {
      const match = item.price.match(/(\d[\d\s]*)/);
      return match ? Number(match[1].replace(/\s/g, "")) : NaN;
    })
    .filter((value) => Number.isFinite(value) && value > 0);
  if (lows.length === 0) return undefined;
  return `od ${Math.min(...lows)}\u00A0Kč`;
}

function SectionHead({
  id,
  kicker,
  title,
  center = false,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  center?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={center ? "section-head is-center" : "section-head"}>
      <p className="kicker">{kicker}</p>
      <h2 id={id}>{title}</h2>
      <span className="section-rule" aria-hidden="true" />
      {children}
    </div>
  );
}

function ContactCard({
  href,
  external = false,
  icon,
  label,
  value,
}: {
  href?: string;
  external?: boolean;
  icon: ReactNode;
  label: string;
  value: string;
}) {
  const body = (
    <>
      <span className="contact-icon">{icon}</span>
      <span>
        <span className="label">{label}</span>
        <span className="value">{value}</span>
      </span>
    </>
  );

  if (!href) {
    return <div className="contact-card">{body}</div>;
  }

  if (external) {
    return (
      <a className="contact-card" href={href} target="_blank" rel="noopener noreferrer">
        {body}
      </a>
    );
  }

  return (
    <a className="contact-card" href={href}>
      {body}
    </a>
  );
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.62 10.79a15.15 15.15 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.57 1 1 0 0 1-.25 1.02l-2.2 2.2Z"
      />
    </svg>
  );
}

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z"
      />
    </svg>
  );
}

function IconPin() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"
      />
    </svg>
  );
}

function IconClock() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm-1 3v5.41l3.8 3.8 1.4-1.42L13 11.59V7h-2Z"
      />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 2h2v2h6V2h2v2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3V2Zm13 8H4v10h16V10Z"
      />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1Z"
      />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm11 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
      />
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 0 1 6.8 12.5l-.3.45.9 2.4-2.5-.85-.42.25a8.1 8.1 0 1 1-4.48-14.75Zm-3.4 3.3c-.24 0-.55.1-.72.42-.25.38-.95 1.16-.95 2.82s.97 3.26 1.1 3.48c.14.22 1.88 3 4.64 4.1 2.23.9 2.68.72 3.16.68.48-.04 1.55-.63 1.77-1.24.22-.61.22-1.13.15-1.24-.07-.11-.26-.18-.55-.32-.28-.14-1.7-.84-1.96-.93-.26-.1-.45-.14-.64.14-.19.28-.74.93-.9 1.12-.17.2-.33.22-.61.08-.28-.14-1.19-.44-2.27-1.4-.84-.75-1.4-1.67-1.57-1.95-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.5-.08-.14-.64-1.54-.88-2.11-.23-.54-.46-.47-.64-.48Z"
      />
    </svg>
  );
}

function IconMessenger() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.14 2 11.25c0 2.9 1.44 5.48 3.7 7.18V22l3.4-1.87c.92.25 1.9.39 2.9.39 5.52 0 10-4.14 10-9.27S17.52 2 12 2Zm1.05 12.48-2.54-2.7-4.96 2.7 5.46-5.8 2.6 2.7 4.9-2.7-5.46 5.8Z"
      />
    </svg>
  );
}
