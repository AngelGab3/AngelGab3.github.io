# Ángel Gabriel Munguía Velázquez — Portafolio Académico

Portafolio personal y académico construido con **Astro 5**, **KaTeX** y **Pages CMS**, diseñado bajo una estética editorial dual (**Obsidian / Papel**) con simulaciones físicas interactivas en `<canvas>`.

## Características principales

- **Bilingüe (`ES` / `EN`)** con rutas estáticas `/es/` y `/en/`.
- **Tema dual (`Obsidian` / `Papel`)** alternable desde la barra superior o pulsando la tecla `D`.
- **Simulaciones de física en vivo** (variedad Fisher–Rao, esfera de Bloch, flujo simpléctico y 10 simulaciones por proyecto en `/scripts/physics-lab.js` y `/lab/`).
- **Sin galería aislada:** las fotografías viven dentro de cada proyecto, investigación o evento de trayectoria (con visor lightbox integrado), y cuando un proyecto aún no tiene fotos muestra su simulación física interactiva como portada.
- **Gestión sin código con Pages CMS:** cada proyecto, investigación y evento vive en su propia carpeta con Markdown + fotos.

## Editar o agregar contenido sin tocar código (Pages CMS)

1. Entra a [https://app.pagescms.org](https://app.pagescms.org) e inicia sesión con GitHub.
2. Selecciona el repositorio `AngelGab3/angelgab3.github.io`.
3. Pages CMS leerá automáticamente [.pages.yml](.pages.yml) y te mostrará tres colecciones:
   - **Proyectos** (`src/content/projects/<carpeta>/index.md`)
   - **Investigación y Lectures** (`src/content/research/<carpeta>/index.md`)
   - **Trayectoria y Eventos** (`src/content/events/<carpeta>/index.md`)
4. Sube fotos desde el gestor de medios (se guardan en `public/media/...`) o colócalas directamente en `public/media/projects/<slug>/`, `public/media/research/<slug>/` o `public/media/events/<slug>/`. El sitio detecta automáticamente nuevas carpetas e imágenes al compilar.

## Desarrollo local

```bash
npm install
npm run dev      # Servidor local en http://localhost:4321
npm run check    # Verificación de tipos Astro / TypeScript
npm run build    # Genera el sitio estático en dist/
```

## Despliegue en GitHub Pages

El workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) compila y publica `dist/` automáticamente en cada `push` a `main`.
En **Settings → Pages** del repositorio, asegúrate de tener **Source: GitHub Actions** seleccionado.
