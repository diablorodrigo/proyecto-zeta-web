import Link from "next/link";
import { ArrowRight, Briefcase, Building2, Landmark } from "lucide-react";
import { SERVICE_LINES } from "@/lib/constants";

const ICONS = {
  inversiones: Briefcase,
  tesoreria: Landmark,
  pymes: Building2,
} as const;

export function HomeServices() {
  return (
    <section className="reveal border-b border-border/70 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            Servicios
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Tres pilares de trabajo
          </h2>
          <p className="mt-3 text-muted-foreground">
            Inversiones para personas y profesionales, tesorería junto a
            estudios contables, y análisis financiero externo para PyMEs.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {SERVICE_LINES.map((service, index) => {
            const Icon = ICONS[service.id];
            return (
              <article
                key={service.id}
                className="zeta-card relative flex flex-col overflow-hidden rounded-3xl border border-border/80 bg-card p-6 shadow-[0_16px_40px_-32px_rgba(30,58,52,0.45)] sm:p-8"
              >
                <span
                  aria-hidden
                  className="absolute top-4 right-5 font-display text-5xl font-bold text-primary/10"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-primary ring-1 ring-primary/10">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                  {service.audience}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {service.description}
                </p>
                <Link
                  href={`/servicios#${service.id}`}
                  className="group mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Ver este servicio
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-8">
          <Link
            href="/servicios"
            className="group inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Ver el detalle de los servicios
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
