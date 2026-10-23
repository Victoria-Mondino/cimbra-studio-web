# Cimbra Studio — Landing

Landing de **Cimbra Studio** (desarrollo web WordPress + SEO) hecha con Next.js (App Router), TypeScript strict, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText, Draggable, Inertia) y Lenis.

## Comandos

```bash
npm install        # instalar dependencias (Node 20.9 o superior)
npm run dev        # desarrollo en http://localhost:3000
npm run build      # build de producción (todo estático / SSG)
npm run start      # servir el build en http://localhost:3000
npm run typecheck  # chequeo de tipos
```

## Dónde se edita cada cosa

| Qué | Dónde |
| --- | --- |
| Textos, servicios, casos, testimonios, FAQ, contacto | `content/site.ts` |
| Textos legales | `content/legal.ts` |
| Colores, tipografía, tamaños fluidos | `app/globals.css` (`@theme`) |
| Metadata SEO, Open Graph | `app/layout.tsx`, `app/opengraph-image.tsx` |
| Schema JSON-LD | `components/JsonLd.tsx` (se arma solo con `content/site.ts`) |
| Envío del formulario | `app/actions/contact.ts` |

## Publicar en Vercel (3 pasos)

1. Subí el proyecto a un repositorio de GitHub (o GitLab/Bitbucket).
2. En vercel.com → **Add New → Project**, importá el repo. Vercel detecta Next.js solo; no cambies nada del build.
3. En **Settings → Environment Variables** agregá `NEXT_PUBLIC_SITE_URL` con tu dominio (ej. `https://cimbrastudio.com`), hacé **Redeploy** y conectá el dominio en **Settings → Domains**.

## Qué reemplazar antes de publicar

- **Hero**: `public/video/hero-forma-3d.(webm|mp4)` es un loop hecho a partir de `public/img/hero-forma-3d.webp`. Podés cambiarlo por un render 3D animado.
- **Imágenes**: `public/img/servicios-escultura.webp`, `proceso-niebla.webp`, `equipo-estudio.webp` (ideal: foto real del equipo) y `public/img/casos/*.webp`. Verificá que tengas derechos de uso de cada una.
- **Contenido de ejemplo**: casos, métricas y testimonios en `content/site.ts` (usá solo datos reales y con permiso).
- **Ciudad y redes**: `site.contact.city` y `site.socials` en `content/site.ts`.
- **Dominio y URLs del schema**: `NEXT_PUBLIC_SITE_URL` (o `site.url`).
- **Envío real del formulario**: integrá Resend, SMTP o tu CRM en `app/actions/contact.ts`.
- **Textos legales**: revisalos con tu asesor en `content/legal.ts`.
