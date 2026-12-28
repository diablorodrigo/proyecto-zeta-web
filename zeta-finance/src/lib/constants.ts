import { PROYECCION_PATH } from "@/lib/proyeccion/path";

export const WHATSAPP_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/5493496462977";

export const WHATSAPP_DISPLAY = "+54 9 3496-462977";

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "consulta@zetafinance.com.ar";

export const INSTAGRAM_HANDLE = "@cristianbernaldez.ok";

export const INSTAGRAM_URL = "https://www.instagram.com/cristianbernaldez.ok";

export const LOCATION_LABEL = "Salta, Argentina";

/** Cargo ya usado en el sitio: asesor financiero matriculado por la CNV. */
export const ADVISOR_NAME = "Cristian Bernaldez";

export const CNV_MATRICULA = "2103";

export const CNV_MATRICULA_LABEL = `Matrícula CNV N° ${CNV_MATRICULA}`;

export const CNV_CREDENTIAL = `${ADVISOR_NAME}, asesor financiero matriculado por la CNV, matrícula N° ${CNV_MATRICULA}`;

/**
 * Aviso del pie. Conserva "orientativa" y "recomendación de inversión
 * personalizada", y suma que no hay promesa de rentabilidad.
 */
export const SITE_DISCLAIMER =
  "La información de esta web es orientativa y no constituye una recomendación de inversión personalizada ni una promesa de rentabilidad.";

export function whatsappLink(message?: string) {
  try {
    const url = new URL(WHATSAPP_URL);
    if (message) url.searchParams.set("text", message);
    return url.toString();
  } catch {
    return WHATSAPP_URL;
  }
}

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: PROYECCION_PATH, label: "Tu plata quieta" },
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const CONTACT_INTERESTS = [
  { id: "inversiones", label: "Inversiones y planificación patrimonial" },
  { id: "tesoreria", label: "Tesorería / Z Contadores" },
  { id: "pymes", label: "Análisis financiero para PyMEs" },
  { id: "no_se", label: "Todavía no lo sé" },
] as const;

export type ContactInterestId = (typeof CONTACT_INTERESTS)[number]["id"];

export const SERVICE_LINES = [
  {
    id: "inversiones",
    title: "Inversiones y planificación patrimonial",
    audience: "Individuos y profesionales",
    description:
      "Armado y seguimiento de carteras en pesos y dólares para individuos y profesionales, alineado al perfil y objetivos de cada cliente.",
    items: [
      "Perfil, horizonte y objetivos, dichos con claridad",
      "Carteras en pesos y en dólares, explicadas paso a paso",
      "Seguimiento y ajustes cuando cambia el contexto o tu situación",
      "Planificación patrimonial de mediano y largo plazo",
    ],
    contactInterest: "inversiones" as const,
  },
  {
    id: "tesoreria",
    title: "Manejo de tesorería con Z Contadores",
    audience: "Estudios contables, profesionales y PyMEs",
    description:
      "Gestión de liquidez, colocación de excedentes de corto plazo y herramientas de mercado en articulación con estudios contables y sus clientes.",
    items: [
      "Lectura de la caja y de los excedentes de corto plazo",
      "Colocación de liquidez con instrumentos de mercado",
      "Trabajo articulado con el estudio contable y sus clientes",
      "Seguimiento de vencimientos, liquidez y costo de dejar la plata quieta",
    ],
    contactInterest: "tesoreria" as const,
  },
  {
    id: "pymes",
    title: "Análisis financiero externo para PyMEs",
    audience: "Dueños y equipos de PyMEs",
    description:
      "Dos modalidades claras: un diagnóstico puntual o un acompañamiento mensual, para leer caja, rentabilidad y deuda con números propios.",
    items: [
      "Diagnóstico financiero puntual: relevamiento, semáforo por pilares e informe ejecutivo con plan de acción",
      "Acompañamiento mensual: caja, rentabilidad real en contexto inflacionario y estructura de deuda",
      "Mirada externa, sin reemplazar al estudio contable",
      "Informe escrito, para decidir con el mismo mapa",
    ],
    contactInterest: "pymes" as const,
    modalities: [
      {
        title: "Diagnóstico financiero puntual",
        description:
          "Relevamiento integral, semáforo por pilares e informe ejecutivo con plan de acción.",
        items: [
          "Relevamiento de caja, resultados, deuda y capital de trabajo",
          "Semáforo por pilares, para ver dónde está la tensión",
          "Informe ejecutivo con un plan de acción concreto",
        ],
      },
      {
        title: "Acompañamiento mensual",
        description:
          "Seguimiento de caja, rentabilidad real en contexto inflacionario y estructura de deuda.",
        items: [
          "Seguimiento de caja y de los vencimientos del mes",
          "Lectura de la rentabilidad real, con inflación de por medio",
          "Revisión de la estructura de deuda y de su costo",
        ],
      },
    ],
  },
] as const;

export const WORK_STEPS = [
  {
    n: "01",
    title: "Primera conversación",
    description:
      "Una llamada para entender si venís por inversiones, por tesorería con tu estudio o por los números de una PyME.",
  },
  {
    n: "02",
    title: "Diagnóstico",
    description:
      "Reviso el caso con tus números: cartera, liquidez o situación de la empresa. Te lo explico sin tecnicismos.",
  },
  {
    n: "03",
    title: "Plan escrito",
    description:
      "Recibís una propuesta clara, con pasos concretos y el alcance de cada modalidad.",
  },
  {
    n: "04",
    title: "Seguimiento",
    description:
      "Revisiones acordadas para ajustar la cartera, la tesorería o el tablero de la PyME.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "¿Trabajás solo con inversores particulares?",
    a: "No. El trabajo cubre tres frentes: inversiones y planificación patrimonial para individuos y profesionales, tesorería junto a estudios contables, y análisis financiero externo para PyMEs.",
  },
  {
    q: "¿Cómo es el trabajo con estudios contables y Z Contadores?",
    a: "La tesorería se arma en articulación con el estudio y sus clientes: liquidez, excedentes de corto plazo y herramientas de mercado. El estudio sigue con lo impositivo y contable. Zeta Finance se ocupa de la lectura financiera y de la colocación.",
  },
  {
    q: "¿Qué incluye el análisis para una PyME?",
    a: "Hay dos modalidades. El diagnóstico puntual es un relevamiento integral, con semáforo por pilares e informe ejecutivo con plan de acción. El acompañamiento mensual sigue caja, rentabilidad real en contexto inflacionario y estructura de deuda.",
  },
  {
    q: "¿La primera consulta tiene costo?",
    a: "No. La primera conversación es gratuita y sin compromiso: vemos tu situación, tus objetivos y te digo con honestidad si puedo ayudarte.",
  },
  {
    q: "¿Gestionás el dinero de forma directa?",
    a: "No. Vos mantenés el control de tus cuentas. Mi trabajo es asesorarte, explicarte cada decisión y acompañarte en el seguimiento. No hay promesa de rentabilidad.",
  },
  {
    q: "¿Hace falta estar en Salta?",
    a: "No. Las reuniones pueden ser por videollamada. Si estás cerca, también podemos vernos en persona.",
  },
] as const;
