import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { CnvNotice } from "@/components/cnv-notice";
import { buttonVariants } from "@/components/ui/button";
import { SERVICE_LINES } from "@/lib/constants";
import { PROYECCION_PATH } from "@/lib/proyeccion/path";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Servicios de consultoría financiera",
  description:
    "Inversiones y planificación patrimonial, manejo de tesorería con Z Contadores y análisis financiero externo para PyMEs, desde Salta.",
  path: "/servicios",
});

export default function ServiciosPage() {
  return (
    <>
      <section className="border-b border-border/70 bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="text-sm font-semibold text-primary">Servicios</p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Tres pilares. Un mismo criterio: claridad antes de decidir.
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Inversiones y patrimonio, tesorería junto a estudios contables, y
            análisis financiero externo para PyMEs.
          </p>
          <CnvNotice className="mt-8 max-w-3xl" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-8">
          {SERVICE_LINES.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                Pilar {String(index + 1).padStart(2, "0")} · {service.audience}
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                {service.title}
              </h2>
              <p className="mt-3 max-w-3xl text-muted-foreground">
                {service.description}
              </p>

              {"modalities" in service && service.modalities ? (
                <div className="mt-8 grid gap-5 lg:grid-cols-2">
                  {service.modalities.map((modality) => (
                    <div
                      key={modality.title}
                      className="rounded-2xl border border-border/80 bg-secondary/30 p-5"
                    >
                      <h3 className="font-display text-xl font-bold">
                        {modality.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {modality.description}
                      </p>
                      <ul className="mt-4 space-y-3">
                        {modality.items.map((item) => (
                          <li key={item} className="flex gap-3 text-sm">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="mt-6 space-y-3">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/contacto?interes=${service.contactInterest}`}
                  className={cn(
                    buttonVariants(),
                    "bg-primary text-primary-foreground",
                  )}
                >
                  Consultar por este servicio
                </Link>
                {service.id === "tesoreria" ? (
                  <Link
                    href={PROYECCION_PATH}
                    className={cn(buttonVariants({ variant: "outline" }))}
                  >
                    Ver cuánto pierde la caja quieta
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-dashed border-border bg-secondary/30 p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold">
            ¿Tu caso cruza más de un pilar?
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Pasa seguido: una PyME con excedentes, un profesional que también
            invierte, o un estudio que quiere ordenar la liquidez de varios
            clientes. Escribime y lo vemos juntos.
          </p>
          <Link
            href="/contacto"
            className="mt-4 inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Ir a contacto
          </Link>
        </div>
      </section>
    </>
  );
}
