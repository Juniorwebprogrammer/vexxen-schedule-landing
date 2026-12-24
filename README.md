# Vexxen Schedule · Landing

Landing de **Vexxen Schedule**: agenda, reservas online y sala de espera para negocios con cita previa.
Next.js 16 + Tailwind CSS 4 + TypeScript, con las mismas capas que las otras landings.

```bash
npm install
cp .env.example .env.local   # y rellena las variables
npm run dev                  # http://localhost:3004
npm run typecheck && npm run lint && npm run build
```

## Estructura

```
src/
├── app/              # layout, página, SEO (sitemap, robots, imagen OG) y Server Action de contacto
├── config/site.ts    # URLs y textos del sitio
├── domain/           # tipos, contratos y errores
├── application/      # casos de uso (contenido y contacto)
├── infrastructure/   # contenido estático (data/content.ts) y contacto contra Vexxen
└── presentation/     # secciones, componentes y capturas de la app (assets/)
diseño/               # capturas de referencia
```

**Los textos, planes, límites y preguntas están en `src/infrastructure/data/content.ts`.**

Las imágenes del producto son capturas de `vexxen-schedule-frontend` con un negocio ficticio («Estudio Aurora») y están
en `src/presentation/assets/`. Si cambia el aspecto de la app, hay que volver a capturarlas y sustituir el archivo con
el mismo nombre.

La landing está en inglés. «Sign in» lleva a la app y «Sign up» a Vexxen; las URLs están en `src/config/site.ts`.

## Variables

| Variable | Para qué |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública de la landing (metadatos y sitemap) |
| `VEXXEN_BASE_URL`, `VEXXEN_CLIENT_ID`, `VEXXEN_API_KEY` | Guardan los mensajes de contacto en Vexxen. Solo servidor |
| `CONTACT_API_KEY` | Clave de `POST /api/contact` para integraciones. Sin ella, responde 401 |

Las `NEXT_PUBLIC_*` se fijan al compilar: si cambian, hay que volver a compilar. El cliente de Vexxen se crea en
vexxen-home:

```bash
bunx tsx scripts/create-client.ts "Landing de Vexxen Schedule"
bunx tsx scripts/set-client-product.ts <clientId> vexxen-schedule
```

Sin esas tres variables el formulario se ve, pero al enviar avisa de que no se ha podido.
