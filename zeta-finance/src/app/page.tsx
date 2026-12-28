import type { Metadata } from "next";
import { CnvNotice } from "@/components/cnv-notice";
import { HomeCta } from "@/components/home/cta";
import { HomeFaq } from "@/components/home/faq";
import { HomeHero } from "@/components/home/hero";
import { HomeHowWeWork } from "@/components/home/how-we-work";
import { HomeProyeccionTeaser } from "@/components/home/proyeccion-teaser";
import { HomeServices } from "@/components/home/services-teaser";
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <section className="border-b border-border/70 bg-background">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <CnvNotice />
        </div>
      </section>
      <HomeServices />
      <HomeProyeccionTeaser />
      <HomeHowWeWork />
      <HomeFaq />
      <HomeCta />
    </>
  );
}
