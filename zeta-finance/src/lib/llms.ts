import {
  ADVISOR_NAME,
  CNV_CREDENTIAL,
  CNV_MATRICULA_LABEL,
  CONTACT_EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOCATION_LABEL,
  SERVICE_LINES,
  SITE_DISCLAIMER,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/constants";
import { PROYECCION_PATH, SITE_URL } from "@/lib/proyeccion/path";

/** URL pública de Z Contadores, indicada para este archivo. El sitio nombra el servicio y no enlaza esta URL. */
export const Z_CONTADORES_URL = "https://zcontadores.vercel.app/";

function abs(path: string) {
  return `${SITE_URL}${path}`;
}

/**
 * Texto de /llms.txt según la convención de llmstxt.org:
 * título, resumen en blockquote, detalle y secciones con enlaces.
 */
export function llmsTxt() {
  const inversiones = SERVICE_LINES[0];
  const tesoreria = SERVICE_LINES[1];
  const pymes = SERVICE_LINES[2];

  return `# Zeta Finance

> Consultoría financiera en Salta: inversiones y planificación patrimonial, tesorería con Z Contadores y análisis financiero externo para PyMEs. Primera consulta sin costo.

Zeta Finance es el sitio de ${ADVISOR_NAME}, asesor financiero matriculado por la CNV, matrícula N° 2103, con base en ${LOCATION_LABEL}. El trabajo cubre tres frentes: inversiones y planificación patrimonial para individuos y profesionales, tesorería junto a estudios contables, y análisis financiero externo para PyMEs.

${CNV_CREDENTIAL}.

Las reuniones pueden ser por videollamada. Si estás cerca, también podemos vernos en persona. No hace falta estar en Salta.

${ADVISOR_NAME} no gestiona el dinero de forma directa: el cliente mantiene el control de sus cuentas. El trabajo es asesorar, explicar cada decisión y acompañar el seguimiento. ${SITE_DISCLAIMER}

## Servicios

Tres pilares de trabajo, con el detalle en la página de servicios.

- [${inversiones.title}](${abs("/servicios#inversiones")}): ${inversiones.description} Público: ${inversiones.audience}.
- [${tesoreria.title}](${abs("/servicios#tesoreria")}): ${tesoreria.description} Público: ${tesoreria.audience}. Plataforma de tesorería: [Z Contadores](${Z_CONTADORES_URL}).
- [${pymes.title}](${abs("/servicios#pymes")}): ${pymes.description} Público: ${pymes.audience}. Hay dos modalidades: diagnóstico financiero puntual y acompañamiento mensual.

## Páginas

- [Inicio](${abs("/")}): Presentación de Zeta Finance, los tres pilares, cómo se trabaja y preguntas frecuentes.
- [Servicios](${abs("/servicios")}): Inversiones y planificación patrimonial, manejo de tesorería con Z Contadores y análisis financiero externo para PyMEs.
- [¿Cuánto pierde tu plata quieta?](${abs(PROYECCION_PATH)}): Herramienta para profesionales, estudios contables y PyMEs. Muestra cuánto poder de compra pierde la caja quieta y compara un plazo fijo, un money market, una caución y las letras hasta su vencimiento.
- [Sobre mí](${abs("/sobre-mi")}): ${ADVISOR_NAME}, ${CNV_MATRICULA_LABEL}. Cómo trabaja: transparencia, independencia y números propios.
- [Contacto](${abs("/contacto")}): Formulario y canales directos. La primera conversación es gratuita y sin compromiso.

## Contacto

Canales tal como figuran en el sitio:

- WhatsApp ${WHATSAPP_DISPLAY}: ${WHATSAPP_URL}
- Instagram ${INSTAGRAM_HANDLE}: ${INSTAGRAM_URL}
- Email: ${CONTACT_EMAIL}
- Ubicación: ${LOCATION_LABEL}
- Horario de respuesta: lunes a viernes, de 9 a 18 h.
- Formulario: ${abs("/contacto")}
`;
}
