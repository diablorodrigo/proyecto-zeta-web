# Zeta Finance

Sitio web en español para **Zeta Finance** (consultoría financiera):

- `/` Inicio · `/servicios` · `/proyeccion` · `/sobre-mi` · `/contacto`

Los tres pilares son inversiones y planificación patrimonial, manejo de tesorería con Z Contadores, y análisis financiero externo para PyMEs.

Stack: **Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui**.

## Requisitos

- Node.js 20+
- npm

## Configuración

```bash
cp .env.example .env.local
```

| Variable | Descripción |
| --- | --- |
| `GOOGLE_SHEETS_WEBHOOK_URL` | Webhook Apps Script. Vacío = modo demo. |
| `NEXT_PUBLIC_WHATSAPP_URL` | Link WhatsApp (default `https://wa.me/5493496462977`). |
| `NEXT_PUBLIC_SITE_URL` | URL canónica del sitio (default `https://www.zetafinance.com.ar`). La usan el sitemap, `robots.txt` y las metaetiquetas. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email público (default `consulta@zetafinance.com.ar`). |

## Desarrollo

Puerto **4327**:

```bash
npm install
npm run dev
```

Abrí [http://127.0.0.1:4327](http://127.0.0.1:4327).

```bash
npm run build && npm start
```

## APIs

- `POST /api/leads`: `tipo`: `contacto` | `proyeccion`
- `GET /api/proyeccion/rates`: tasas vivas para la herramienta de plata quieta

## Google Sheets

Los leads (contacto y proyección) se agregan a una hoja de cálculo. No hay base de datos.

Columnas que manda el sitio: `timestamp`, `fecha` (horario de Salta), `tipo`, `nombre`, `telefono`, `email`, `profesion`, `activos_json`, `mensaje`.

El script para pegar en la hoja está en `scripts/google-sheets-leads.js`. Crea la pestaña `Leads` con estas columnas: `timestamp`, `fecha_salta`, `tipo`, `nombre`, `telefono`, `email`, `profesion`, `detalle`, `mensaje`.

### Configuración, una sola vez

1. Entrá a [Google Sheets](https://sheets.google.com) con la cuenta donde vas a leer los contactos y creá una hoja en blanco. Nombre sugerido: `Zeta Finance Leads`.
2. En esa hoja: **Extensiones → Apps Script**. Borrá el ejemplo y pegá `scripts/google-sheets-leads.js`. Guardá. Tiene que ser el script de esta hoja, no un proyecto suelto de script.google.com.
3. **Implementar → Implementación nueva → Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
4. Copiá la URL que termina en `/exec`.
5. En Vercel → el proyecto del sitio → **Settings → Environment Variables**:
   - Name: `GOOGLE_SHEETS_WEBHOOK_URL`
   - Value: esa URL
   - Environments: **Production** y **Preview**
6. **Redeploy** el último deployment para que tome la variable.

Abrir la URL `/exec` en el navegador tiene que mostrar `{"ok":true,"service":"zeta-leads"}`. Si Google pide login, el acceso no es «Cualquier persona».

## Contacto

- WhatsApp: +54 9 3496-462977 (`https://wa.me/5493496462977`)
- Instagram: [@cristianbernaldez.ok](https://www.instagram.com/cristianbernaldez.ok)
- Email: consulta@zetafinance.com.ar
- Ubicación: Salta, Argentina

## Licencia

Uso privado. Zeta Finance.
