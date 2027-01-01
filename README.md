# Portafolio Dev

Portafolio personal para presentar servicios, habilidades y proyectos de desarrollo frontend e ingeniería de software. Construido con Astro, React y Tailwind CSS, con enfoque en rendimiento, accesibilidad y una experiencia visual moderna.

![Hero](src/assets/hero-image.png "Homepage")

## Stack tecnológico

- **Astro 7** — Framework principal y generación estática.
- **React 19** — Componentes interactivos (selector de tema e iconos del stack).
- **Tailwind CSS v4 + DaisyUI 5** — Estilos utilitarios y sistema de componentes.
- **Zustand** — Gestión del estado del tema (claro/oscuro).
- **Content Collections** — Gestión de proyectos a partir de archivos Markdown.
- **TypeScript** — Tipado del código.
- **animate.css** — Animaciones de entrada.
- **pnpm** — Gestor de paquetes.

## Requisitos

- Node.js `>=22.23.4`
- pnpm

## Comandos

Todos los comandos se ejecutan desde la raíz del proyecto:

| Comando | Acción |
| :--- | :--- |
| `pnpm install` | Instala las dependencias |
| `pnpm dev` | Inicia el servidor de desarrollo en `localhost:4321` |
| `pnpm build` | Genera el sitio de producción en `./dist/` |
| `pnpm preview` | Previsualiza el build localmente |
| `pnpm astro ...` | Ejecuta comandos del CLI de Astro |

## Estructura del proyecto

```text
/
├── public/                     # Recursos estáticos (favicon, iconos)
├── src/
│   ├── assets/img/             # Imágenes del proyecto
│   ├── components/             # Componentes Astro (Hero, About, Services, Projects, etc.)
│   │   └── react/              # Componentes React (ThemeToggle, StackIcons)
│   ├── content/
│   │   └── proyectos/          # Proyectos en Markdown
│   ├── content.config.ts       # Esquema de la colección de proyectos
│   ├── data/portfolio.ts       # Datos de perfil, skills, servicios y contacto
│   ├── layouts/Layout.astro    # Layout base (metadatos, fuentes, tema inicial)
│   ├── pages/index.astro       # Página principal
│   ├── schemas/                # Esquemas de validación
│   ├── scripts/reveal.ts       # Animaciones de aparición al hacer scroll
│   ├── stores/theme.ts         # Estado y persistencia del tema
│   ├── styles/global.css       # Estilos globales y temas de DaisyUI
│   └── types/                  # Tipos compartidos
├── astro.config.mjs            # Configuración de Astro (alias `@/*`, Tailwind, React)
└── package.json
```

## Secciones del sitio

- **Inicio** — Presentación principal y llamada a la acción.
- **Sobre mí** — Formación, filosofía de trabajo y logros.
- **Servicios** — Áreas de especialización.
- **Proyectos** — Casos destacados cargados desde Content Collections.
- **Contacto** — Enlaces y vías de comunicación.

## Cómo agregar un proyecto

Crea un archivo `.md` en `src/content/proyectos/` con el siguiente frontmatter:

```md
---
badge: "Categoría"
title: "Nombre del proyecto"
subtitle: "Descripción breve"
url: "https://enlace-del-proyecto"
tags: ["astro", "react", "typescript"]
---

Descripción detallada del proyecto.
```

El proyecto se mostrará automáticamente en la sección **Proyectos**.

## Personalización

- **Contenido del perfil, skills, servicios y contacto:** `src/data/portfolio.ts`.
- **Temas claro/oscuro:** `src/styles/global.css` (temas `capb` y `capb-light`) y `src/stores/theme.ts`.
- **Metadatos, fuentes e iconos:** `src/layouts/Layout.astro`.
- **Estilos globales:** `src/styles/global.css`.

## Temas y accesibilidad

- Modo claro/oscuro con persistencia en `localStorage`.
- Detección inicial de la preferencia del sistema.
- Enlace "Saltar al contenido" para navegación por teclado.
- Animaciones de aparición progresiva con soporte para `prefers-reduced-motion`.

## Licencia

© 2026. Todos los derechos reservados.

El código y el contenido de este proyecto son propiedad de su autor. No está permitida su copia, modificación, distribución ni uso comercial sin autorización previa por escrito.
