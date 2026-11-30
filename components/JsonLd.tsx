import { CITY, EMAIL, ICO, PHONE_TEL, POSTCODE, STREET } from "@/lib/content";
import { buildFaqPageJsonLd } from "@/lib/faq";
import { hasPriceList, isFilled, priceItems, salon, socialLinks } from "@/lib/salon";
import { SITE_DESCRIPTION, SITE_NAME, SITE_OG_IMAGE, SITE_URL } from "@/lib/site";

function jsonLdScript(data: unknown) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function offerFromPrice(item: { service: string; price: string }) {
  const offer: Record<string, unknown> = {
    "@type": "Offer",
    name: item.service,
    description: item.price,
    itemOffered: {
      "@type": "Service",
      name: item.service,
    },
  };

  const amount = item.price.trim().match(/^(\d+(?:[.,]\d+)?)\s*(?:Kč)?$/);
  if (amount) {
    offer.price = amount[1].replace(",", ".");
    offer.priceCurrency = "CZK";
  }

  return offer;
}

export function JsonLd() {
  const sameAs = [
    ...socialLinks().map((item) => item.href),
    isFilled(salon.googleReviewsUrl) ? salon.googleReviewsUrl.trim() : "",
  ].filter(Boolean);

  const business: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#salon`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    telephone: PHONE_TEL,
    email: EMAIL,
    image: [SITE_OG_IMAGE, `${SITE_URL}/images/hero-aussie-1600.webp`],
    address: {
      "@type": "PostalAddress",
      streetAddress: STREET,
      postalCode: POSTCODE,
      addressLocality: CITY,
      addressCountry: "CZ",
    },
    areaServed: {
      "@type": "City",
      name: CITY,
    },
    identifier: {
      "@type": "PropertyValue",
      name: "IČO",
      value: ICO,
    },
    founder: {
      "@type": "Person",
      name: "Klára Zelinka",
      honorificSuffix: "DiS",
    },
    currenciesAccepted: "CZK",
    paymentAccepted: "Hotovost, QR kód",
  };

  if (hasPriceList()) {
    business.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: "Ceník",
      itemListElement: priceItems().map(offerFromPrice),
    };
  }

  if (sameAs.length > 0) {
    business.sameAs = sameAs;
  }

  if (isFilled(salon.openingHours)) {
    business.openingHours = salon.openingHours.trim();
  }

  const rating =
    salon.googleRating !== null &&
    Number.isFinite(salon.googleRating) &&
    salon.googleRating >= 1 &&
    salon.googleRating <= 5
      ? salon.googleRating
      : null;
  const reviewCount =
    salon.googleReviewCount !== null &&
    Number.isInteger(salon.googleReviewCount) &&
    salon.googleReviewCount > 0
      ? salon.googleReviewCount
      : null;
  if (rating !== null && reviewCount !== null) {
    business.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: rating,
      bestRating: 5,
      worstRating: 1,
      reviewCount,
    };
  }

  const reviewItems = salon.reviews
    .filter(
      (item) =>
        item.name.trim() &&
        item.text.trim() &&
        Number.isFinite(item.rating) &&
        item.rating >= 1 &&
        item.rating <= 5,
    )
    .slice(0, 3);
  if (reviewItems.length > 0) {
    business.review = reviewItems.map((item) => ({
      "@type": "Review",
      author: { "@type": "Person", name: item.name.trim() },
      reviewBody: item.text.trim(),
      reviewRating: {
        "@type": "Rating",
        ratingValue: Math.round(item.rating),
        bestRating: 5,
        worstRating: 1,
      },
    }));
  }

  business.geo = {
    "@type": "GeoCoordinates",
    latitude: 49.755334,
    longitude: 16.471355,
  };

  return (
    <>
      {jsonLdScript(business)}
      {jsonLdScript(buildFaqPageJsonLd())}
    </>
  );
}
