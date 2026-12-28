import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/contacto";
import {
  CONTACT_INTERESTS,
  type ContactInterestId,
} from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contacto",
  description:
    "Consultá por inversiones, tesorería con Z Contadores o análisis financiero para PyMEs. Primera conversación sin costo.",
  path: "/contacto",
});

function parseInterest(value: string | string[] | undefined): ContactInterestId {
  const raw = Array.isArray(value) ? value[0] : value;
  const match = CONTACT_INTERESTS.find((item) => item.id === raw);
  return match?.id ?? "no_se";
}

export default async function ContactoPage({
  searchParams,
}: {
  searchParams: Promise<{ interes?: string | string[] }>;
}) {
  const params = await searchParams;
  return (
    <section className="border-b border-border/70">
      <ContactForm initialInterest={parseInterest(params.interes)} />
    </section>
  );
}
