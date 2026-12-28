import type { Metadata } from "next";
import Link from "next/link";
import { CnvNotice } from "@/components/cnv-notice";
import { buttonVariants } from "@/components/ui/button";
import { SERVICE_LINES } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Sobre mí",
  description:
    "Cristian Bernaldez, asesor financiero matriculado por la CNV. Inversiones, tesorería con estudios contables y análisis para PyMEs, desde Salta.",
  path: "/sobre-mi",
});

const PRINCIPLES = [
  {
    title: "Transparencia",
    description:
      "Te explico cada decisión y cada costo antes de tomarlo. Si algo no te cierra, no se hace.",
  },
  {
    title: "Independencia",
    description:
      "Trabajo con más de un intermediario, según el caso. No hay un producto único para empujar.",
  },
  {
    title: "Números propios",
    description:
      "La estrategia sale de tu cartera, de la caja del estudio o de los números de la PyME. No de una receta genérica.",
  },
] as const;

export default function SobreMiPage() {
  return (
    <>
      <section className="border-b border-border/70 bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="text-sm font-semibold text-primary">Sobre mí</p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Claridad primero. Después, la estrategia.
          </h1>
          <CnvNotice prominent className="mt-8 max-w-3xl" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          <p>
            <strong className="font-semibold text-foreground">
              Zeta Finance
            </strong>{" "}
            nace de una idea sencilla: personas, estudios y PyMEs no necesitan
            productos complicados. Necesitan a alguien que se siente, ordene
            los números y explique las cosas en un idioma normal.
          </p>
          <p>
            Acompaño tres tipos de trabajo: inversiones y planificación
            patrimonial, tesorería en articulación con estudios contables, y
            análisis financiero externo para PyMEs. Sin promesas de
            rentabilidad y sin decisiones que no entiendas.
          </p>
          <p>
            Cada proceso empieza igual: una conversación honesta sobre dónde
            estás, a dónde querés llegar y qué riesgo estás realmente dispuesto
            a asumir. A partir de ahí armamos un plan escrito, con pasos
            concretos, y lo revisamos con el tiempo.
          </p>
        </div>

        <h2 className="mt-14 font-display text-2xl font-bold">En qué trabajo</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {SERVICE_LINES.map((service) => (
            <article
              key={service.id}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <h3 className="font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </article>
          ))}
        </div>

        <h2 className="mt-14 font-display text-2xl font-bold">Cómo trabajo</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <Link
          href="/contacto"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-10 bg-primary text-primary-foreground",
          )}
        >
          Hablemos de tu caso
        </Link>
      </section>
    </>
  );
}
