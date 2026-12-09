---
title_es: GalaxyAE & MaNGA-DESOM — Astrofísica Computacional
title_en: GalaxyAE & MaNGA-DESOM — Computational Astrophysics
summary_es: Replicación modularizada en Python/TensorFlow de mapas autoorganizados profundos (DESOM) para agrupamiento espectral de galaxias MaNGA IFU (3650–8950 Å, S/N ≥ 10, cubos FITS con multiprocesamiento).
summary_en: Modular Python/TensorFlow pipeline replicating Deep Embedded Self-Organizing Maps (DESOM) for MaNGA IFU galaxy spectroscopy (3650–8950 Å, S/N ≥ 10, parallel FITS Voronoi binning).
category: physics
date: "2025 – Presente"
order: 6
featured: false
formula: 'z = f_\theta(x) \;\cdot\; \mathrm{DESOM}'
sim: som-galaxy
cover: /media/projects/galaxyae-manga-desom/cover.png
cover_position: center
gallery:
  - /media/projects/galaxyae-manga-desom/cover.png
  - /media/projects/galaxyae-manga-desom/figure_10_desom2_galaxy_grid_10x10.png
  - /media/projects/galaxyae-manga-desom/figure_3_desom1_prototypes_15x15.png
  - /media/projects/galaxyae-manga-desom/figure_5_desom1_physical_parameters.png
  - /media/projects/galaxyae-manga-desom/figure_12_node_morphology_zoom.png
tags:
  - Autoencoders
  - DESOM
  - Astrophysics
  - TensorFlow
github: https://github.com/AngelGab3/GalaxyAE
secondary_repo: https://github.com/AngelGab3/MaNGA-DESOM
secondary_label_es: Repo MaNGA-DESOM
secondary_label_en: MaNGA-DESOM Repo
body_en: |
  Computational astrophysics pipelines for unsupervised spectroscopic galaxy clustering and morphological latent-space mapping:

  - **GalaxyAE:** Sequential Deep Embedded Self-Organizing Map (**DESOM**) models clustering galaxies directly from multi-wavelength spectral signatures.
  - **MaNGA-DESOM (strict paper replication):** Modular pipeline reproducing the results and figures of *Teimoorinia, Archinuk, Woo et al.* (*The Astronomical Journal* / `arXiv:2112.03425`):
    - Rest-frame wavelength range fixed at **`[3650, 8950] Å`** across 4,544 logarithmic bins with spaxel quality filter $S/N \ge 10.0$ and emission-line-safe outlier rejection.
    - Parallel FITS `LOGCUBE` ingestion and Voronoi binning via `ProcessPoolExecutor` under strict `spawn` multiprocessing isolation.
    - Quantization error and topographic error evaluation in both latent and spectral spaces.
---

Tuberías computacionales para agrupamiento espectroscópico no supervisado y mapeo morfológico en astrofísica:

- **GalaxyAE:** Modelos secuenciales *Deep Embedded Self-Organizing Map* (**DESOM**) que agrupan galaxias a partir de sus espectros multifrecuencia.
- **MaNGA-DESOM (replicación fiel al artículo científico):** Implementación modularizada de *Teimoorinia, Archinuk, Woo et al.* (*The Astronomical Journal* / `arXiv:2112.03425`):
  - Rango en reposo fijado en **`[3650, 8950] Å`** ($4544$ bins logarítmicos) con filtro de calidad de baxel $S/N \ge 10.0$ y descarte global de atípicos protegiendo líneas de emisión.
  - Descarga, apertura de cubos FITS `LOGCUBE` y *Voronoi binning* en paralelo mediante `ProcessPoolExecutor` con aislamiento estricto `spawn`.
  - Evaluación cuantitativa de error de cuantización y error topográfico en el espacio latente y original.
