import type { MetadataRoute } from "next";
import { PROYECCION_PATH, SITE_URL } from "@/lib/proyeccion/path";

const ROUTES = [
  "",
  "/servicios",
  PROYECCION_PATH,
  "/sobre-mi",
  "/contacto",
  "/llms.txt",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
