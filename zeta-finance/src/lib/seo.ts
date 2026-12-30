import type { Metadata } from "next";
import {
  ADVISOR_NAME,
  CNV_CREDENTIAL,
  CNV_MATRICULA,
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/constants";
import { SITE_URL } from "@/lib/proyeccion/path";

export const HOME_TITLE =
  "Asesor financiero en Salta | Inversiones, tesorería y PyMEs";

export const HOME_DESCRIPTION =
  "Consultoría financiera en Salta: inversiones y planificación patrimonial, tesorería con Z Contadores y análisis financiero externo para PyMEs. Primera consulta sin costo.";

type OgImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

const DEFAULT_OG_IMAGE: OgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Zeta Finance: inversiones, tesorería y análisis para PyMEs",
};

export function pageMetadata({
  title,
  description,
  path,
  images,
  omitImages = false,
}: {
  title: string;
  description: string;
  path: string;
  images?: OgImage[];
  /** Deja que el opengraph-image del segmento (por ejemplo /proyeccion) ponga la imagen. */
  omitImages?: boolean;
}): Metadata {
  const fullTitle = title.includes("Zeta Finance")
    ? title
    : `${title} | Zeta Finance`;
  const ogImages = omitImages ? undefined : (images ?? [DEFAULT_OG_IMAGE]);

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      locale: "es_AR",
      type: "website",
      siteName: "Zeta Finance",
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(ogImages ? { images: ogImages } : {}),
    },
  };
}

const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Salta",
  addressRegion: "Salta",
  addressCountry: "AR",
} as const;

const AREA_SERVED = [
  {
    "@type": "Country",
    name: "Argentina",
  },
  {
    "@type": "AdministrativeArea",
    name: "Salta",
  },
] as const;

const CONTACT_POINTS = [
  {
    "@type": "ContactPoint",
    contactType: "WhatsApp",
    telephone: WHATSAPP_DISPLAY,
    url: WHATSAPP_URL,
    availableLanguage: "Spanish",
    areaServed: "AR",
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
  },
  {
    "@type": "ContactPoint",
    contactType: "email",
    email: CONTACT_EMAIL,
    availableLanguage: "Spanish",
    areaServed: "AR",
  },
] as const;

const CNV_IDENTIFIER = {
  "@type": "PropertyValue",
  propertyID: "CNV",
  name: "Matrícula CNV",
  value: CNV_MATRICULA,
} as const;

export function organizationJsonLd() {
  return {
    "@type": ["FinancialService", "Organization"],
    "@id": `${SITE_URL}/#organization`,
    name: "Zeta Finance",
    url: SITE_URL,
    logo: `${SITE_URL}/logo-zeta-finance.png`,
    image: `${SITE_URL}/logo-zeta-finance.png`,
    email: CONTACT_EMAIL,
    telephone: WHATSAPP_DISPLAY,
    address: POSTAL_ADDRESS,
    areaServed: AREA_SERVED,
    contactPoint: CONTACT_POINTS,
    sameAs: [INSTAGRAM_URL],
    identifier: CNV_IDENTIFIER,
    description: `Consultoría financiera en Salta: inversiones y planificación patrimonial, tesorería con estudios contables y análisis financiero externo para PyMEs. ${CNV_CREDENTIAL}.`,
  };
}

export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#cristian-bernaldez`,
    name: ADVISOR_NAME,
    url: `${SITE_URL}/sobre-mi`,
    jobTitle: "Asesor financiero matriculado por la CNV",
    email: CONTACT_EMAIL,
    telephone: WHATSAPP_DISPLAY,
    address: POSTAL_ADDRESS,
    areaServed: AREA_SERVED,
    contactPoint: CONTACT_POINTS,
    sameAs: [INSTAGRAM_URL],
    identifier: CNV_IDENTIFIER,
    worksFor: { "@id": `${SITE_URL}/#organization` },
    description: CNV_CREDENTIAL,
  };
}

/** JSON-LD del layout: FinancialService de Zeta Finance y Person de Cristian Bernaldez. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationJsonLd(), personJsonLd()],
  };
}
