import type { Metadata } from "next";
import { ProyeccionApp } from "@/components/proyeccion/proyeccion-app";
import { PROYECCION_PATH } from "@/lib/proyeccion/path";
import { pageMetadata } from "@/lib/seo";

const title = "¿Cuánto pierde tu plata quieta?";
const description =
  "Para profesionales, estudios contables y PyMEs: mirá cuánto poder de compra pierde la caja quieta y cómo se comparan un plazo fijo, un money market, una caución y las letras hasta su vencimiento.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: PROYECCION_PATH,
  omitImages: true,
});

export default function ProyeccionPage() {
  return <ProyeccionApp />;
}
