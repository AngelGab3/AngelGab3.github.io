# Gabriel Velázquez — Portafolio Académico

<div align="center">
  <img src="docs/screenshots/hero-obsidian.png" alt="Gabriel Velázquez — Física Computacional, Geometría e Inteligencia Artificial" width="100%">
  <br>
  <p><i>"Comprender la estructura matemática detrás del fenómeno; expresar cada proyecto entre rigor numérico, geometría y diseño editorial."</i></p>
  <p><a href="https://angelgab3.github.io"><b>angelgab3.github.io</b></a> · Bilingüe (<code>/es/</code> · <code>/en/</code>) · Temas duales (<b>Obsidian</b> · <b>Papel</b>)</p>
</div>

---

## Filosofía y Especificaciones

Portafolio académico y laboratorio interactivo de **Gabriel Velázquez** (Licenciatura en Física, Programa de Honores, UDLAP), diseñado como una arquitectura editorial minimalista que unifica física computacional, computación cuántica, geometría diferencial y desarrollo de sistemas inteligentes dentro de una base estática sin fricción de mantenimiento.

* **Arquitectura:** Sitio estático bilingüe (`/es/` y `/en/`) construido en **Astro 5**, generando 38 rutas HTML en `< 2 s` con redirecciones automáticas para URLs heredadas.
* **Paleta Editorial Dual:** Modo **Obsidian** (`#0C0C0E`, superficie `#141418`, acentos champagne `#DAC5A7` y cian óptico `#7DD3FC`) y modo **Papel** (`#F5F1E8`, tinta `#171A21`, azul prusiano `#1E3A5F`), alternables desde la barra superior o mediante la tecla `D`.
* **Contenido sin Código:** Cada proyecto, investigación y evento reside en su propia carpeta autocontenida (`Markdown + LaTeX + fotos`) administrable visualmente desde **Pages CMS** ([`.pages.yml`](.pages.yml)), sin galerías aisladas ni edición manual de plantillas.
* **Entorno Técnico:** Astro 5, TypeScript estricto, renderizado matemático **KaTeX** en tiempo de compilación (`unified` · `remark-math` · `rehype-katex`) y motor propio de simulaciones en Canvas 2D ([`physics-lab.js`](public/scripts/physics-lab.js)).

---

## Galería Visual

### Sistema Editorial Dual (Obsidian y Papel)

La interfaz adopta geometría suiza limpia —barra fija con divisores finos (*hairlines*), tipografía combinada (`Space Grotesk` + `Instrument Serif` + `JetBrains Mono`) y metadatos sin recuadros ni superposiciones sobre gráficos— con transición instantánea entre lectura nocturna y papel cálido.

<table align="center">
  <tr>
    <th width="50%">Obsidian · Modo Oscuro</th>
    <th width="50%">Papel · Lectura Editorial</th>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/hero-obsidian.png" alt="Portada en modo Obsidian"></td>
    <td width="50%"><img src="docs/screenshots/hero-papel.png" alt="Portada en modo Papel"></td>
  </tr>
</table>

### Casos de Estudio, Ecuaciones y Laboratorio

Cada caso de estudio integra métricas clave, renderizado exacto de ecuaciones en KaTeX y documentación bilingüe. Cuando una carpeta aún no incluye fotografías, el sitio sintetiza automáticamente una visualización física interactiva en tiempo real; al añadir imágenes, se activan tiras contextuales y visor modal (*Lightbox*).

<table align="center">
  <tr>
    <td width="50%" align="center">
      <b>Casos de estudio destacados y simulaciones</b><br>
      <img src="docs/screenshots/projects-featured.png" alt="Casos de estudio destacados">
    </td>
    <td width="50%" align="center">
      <b>Detalle de proyecto con KaTeX y óptica escalar</b><br>
      <img src="docs/screenshots/project-katex.png" alt="Detalle de proyecto con ecuaciones KaTeX">
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <b>Laboratorio interactivo (Bloch, Fisher–Rao, Simpléctico)</b><br>
      <img src="docs/screenshots/physics-lab.png" alt="Laboratorio físico interactivo con Esfera de Bloch">
    </td>
    <td width="50%" align="center">
      <b>Trayectoria cronológica unificada por año</b><br>
      <img src="docs/screenshots/timeline-research.png" alt="Línea de tiempo cronológica de trayectoria">
    </td>
  </tr>
</table>

---

## Flujo Editorial sin Código (Pages CMS)

Todo el contenido dinámico se organiza por carpetas en `src/content/` y su contraparte multimedia en `public/media/`. Al compilar, [`resolveGalleryImages`](src/lib/media.ts) explora cada carpeta de medios automáticamente:

| Colección | Carpeta de Markdown | Carpeta de Fotos | Comportamiento en UI |
| :--- | :--- | :--- | :--- |
| **Proyectos** | `src/content/projects/<slug>/index.md` | `public/media/projects/<slug>/` | Usa portada + galería Lightbox si hay fotos; si no, renderiza su simulación `<canvas>` (`sim`). |
| **Investigación y Lectures** | `src/content/research/<slug>/index.md` | `public/media/research/<slug>/` | Tarjetas bilingües con supervisor, repositorios y tira fotográfica contextual. |
| **Trayectoria y Eventos** | `src/content/events/<slug>/index.md` | `public/media/events/<slug>/` | Tabla anual (`talk`, `workshop`, `conference`, `award`, `volunteering`) con visor integrado si hay fotos. |

Para crear o editar cualquier carpeta desde el navegador sin tocar código:

1. Entra a [https://app.pagescms.org](https://app.pagescms.org) e inicia sesión con GitHub.
2. Selecciona el repositorio `AngelGab3/AngelGab3.github.io` (lee automáticamente [`.pages.yml`](.pages.yml)).
3. Elige **Proyectos**, **Investigación y Lectures** o **Trayectoria y Eventos**, edita el Markdown/LaTeX y arrastra tus fotografías.
4. Al guardar, GitHub Actions compila y publica los cambios automáticamente en `https://angelgab3.github.io`.

---

## Estructura del Repositorio

| Ruta | Contenido | Función |
| :--- | :--- | :--- |
| `src/content/` | Colecciones `projects/`, `research/` y `events/` | Fuentes Markdown + LaTeX organizadas una carpeta por entrada. |
| `src/components/` | `Navbar`, `Hero`, `FeaturedProjects`, `ProjectGrid`, `ResearchSection`, `TimelineSection`, `CredentialsSection`, `Lightbox`, `Footer` | Bloques modulares bilingües y visor modal accesible. |
| `src/pages/` | `[lang]/index.astro`, `[lang]/projects/[slug].astro`, `[lang]/lab.astro`, `[lang]/cv.astro` y redirecciones | Rutas estáticas ES/EN y compatibilidad con URLs previas. |
| `src/lib/` | [`markdown.ts`](src/lib/markdown.ts) y [`media.ts`](src/lib/media.ts) | Compilador Markdown+KaTeX (`unified`) y autodetección de galerías por carpeta. |
| `src/styles/` | [`global.css`](src/styles/global.css) | Sistema tipográfico y tokens duales **Obsidian / Papel**. |
| `public/scripts/` | [`physics-lab.js`](public/scripts/physics-lab.js) | Motor de simulaciones en Canvas 2D (3 modos globales + 10 simulaciones por proyecto). |
| `public/media/` | `projects/`, `research/`, `events/` | Almacenamiento de fotografías gestionado por Pages CMS o manualmente. |
| `.pages.yml` | Esquema editorial | Definición de colecciones y campos para Pages CMS. |
| `.github/workflows/` | [`deploy.yml`](.github/workflows/deploy.yml) | Compilación y despliegue automático en GitHub Pages. |
| `docs/screenshots/` | Capturas de interfaz | Recursos visuales utilizados en la portada del repositorio. |

---

## Inicio Rápido y Despliegue

Requisitos: **Node.js $\ge 20$** y npm.

```bash
npm install
npm run dev      # Servidor local en http://localhost:4321
npm run check    # Verificación estricta de tipos (Astro + TypeScript)
npm run build    # Genera el sitio estático en dist/
```

El flujo [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) compila y despliega `dist/` automáticamente tras cada `push` a `main` (requiere **Settings → Pages → Source: GitHub Actions** en el repositorio).
