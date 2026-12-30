import assert from "node:assert/strict";
import { test } from "vitest";
import { llmsTxt, Z_CONTADORES_URL } from "@/lib/llms";
import { personJsonLd, siteJsonLd } from "@/lib/seo";

test("llms.txt sigue la convención y usa solo datos del sitio", () => {
  const text = llmsTxt();
  assert.equal(text.startsWith("# Zeta Finance\n"), true);
  assert.match(text, /^> .+/m);
  assert.match(text, /Cristian Bernaldez/);
  assert.match(text, /asesor financiero matriculado por la CNV/);
  assert.match(text, /matrícula N° 2103/);
  assert.match(text, /Salta, Argentina/);
  assert.match(text, /Inversiones y planificación patrimonial/);
  assert.match(text, /Manejo de tesorería con Z Contadores/);
  assert.match(text, /Análisis financiero externo para PyMEs/);
  assert.match(text, /WhatsApp \+54 9 3496-462977/);
  assert.match(text, /Instagram @cristianbernaldez\.ok/);
  assert.match(text, /consulta@zetafinance\.com\.ar/);
  assert.match(text, /https:\/\/www\.zetafinance\.com\.ar\/servicios/);
  assert.match(text, /https:\/\/www\.zetafinance\.com\.ar\/sobre-mi/);
  assert.match(text, /https:\/\/www\.zetafinance\.com\.ar\/contacto/);
  assert.equal(text.includes(Z_CONTADORES_URL), true);
  assert.equal(/auditor/i.test(text), false);
  assert.equal(/Balanz|ALyC/i.test(text), false);
});

test("el JSON-LD del sitio parsea y describe FinancialService y Person", () => {
  const raw = JSON.stringify(siteJsonLd());
  const parsed = JSON.parse(raw) as {
    "@context": string;
    "@graph": Array<Record<string, unknown>>;
  };
  assert.equal(parsed["@context"], "https://schema.org");
  assert.equal(parsed["@graph"].length, 2);

  const org = parsed["@graph"][0];
  const person = parsed["@graph"][1];
  assert.deepEqual(org["@type"], ["FinancialService", "Organization"]);
  assert.equal(org.name, "Zeta Finance");
  assert.equal(org.url, "https://www.zetafinance.com.ar");
  assert.equal(org.logo, "https://www.zetafinance.com.ar/logo-zeta-finance.png");
  assert.equal(person["@type"], "Person");
  assert.equal(person.name, "Cristian Bernaldez");
  assert.equal(personJsonLd().jobTitle, "Asesor financiero matriculado por la CNV");

  const address = org.address as Record<string, string>;
  assert.equal(address.addressLocality, "Salta");
  assert.equal(address.addressRegion, "Salta");
  assert.equal(address.addressCountry, "AR");

  const area = org.areaServed as Array<{ name: string }>;
  assert.equal(area.some((item) => item.name === "Argentina"), true);
  assert.equal(area.some((item) => item.name === "Salta"), true);

  const serialized = JSON.stringify(parsed);
  assert.equal(/auditor/i.test(serialized), false);
  assert.equal(/Balanz|ALyC/i.test(serialized), false);
});
