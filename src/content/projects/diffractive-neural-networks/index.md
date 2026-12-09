---
title_es: Redes Neuronales Difractivas (D²NN)
title_en: Diffractive Deep Neural Networks (D²NN)
summary_es: Simulación en PyTorch, teoría de difracción escalar, análisis de conectividad y tolerancias de fabricación para Redes Neuronales Difractivas en el visible (90.63% en 1000×1000 neuronas sobre 11 clases).
summary_en: PyTorch simulation, scalar diffraction theory, connectivity scaling, and fabrication tolerance analysis for visible-wavelength Diffractive Deep Neural Networks (90.63% test accuracy at 1000×1000 neurons across 11 classes).
category: physics
date: "2025"
order: 3
featured: true
formula: 'U(z) = \mathcal{F}^{-1}\{H_{\mathrm{BL}}\,\mathcal{F}\{U_0 e^{i\Phi}\}\}'
sim: diffraction
cover: /media/projects/diffractive-neural-networks/cover.png
cover_position: center
gallery:
  - /media/projects/diffractive-neural-networks/cover.png
  - /media/projects/diffractive-neural-networks/full_fases.png
  - /media/projects/diffractive-neural-networks/full_confusion.png
  - /media/projects/diffractive-neural-networks/val_fresnel.png
  - /media/projects/diffractive-neural-networks/full_fabricacion.png
tags:
  - Fourier Optics
  - PyTorch
  - Wirtinger Calculus
  - LaTeX
github: https://github.com/AngelGab3/Final_Project_Optics_Difractive_Neural_Networks
metrics_es:
  - "90.63% precisión en prueba (1000×1000, 11 clases)"
  - "Gradiente de Wirtinger verificado a 4.49×10⁻¹⁶"
  - "< 0.04% error vs. solución analítica de Fresnel"
metrics_en:
  - "90.63% test accuracy (1000×1000, 11 classes)"
  - "Wirtinger gradient verified to 4.49×10⁻¹⁶"
  - "< 0.04% max error vs. analytical Fresnel"
body_en: |
  Numerical reproduction, physical validation, and full theoretical derivation of **Visible-Wavelength Diffractive Deep Neural Networks ($\text{D}^2\text{NN}$)**, based on Chen et al. (*Engineering* 7, 2021):

  - **Scalar Fourier propagation:** Implemented with the **Rayleigh–Sommerfeld** diffraction integral and **band-limited angular spectrum** (Matsushima & Shimobaba, 2009) to eliminate aliasing beyond $z_c$. Verified against analytical Fresnel integrals on square apertures (**0.04% max error**).
  - **Neuron Fresnel-number scaling:** Proved the exact equivalence $D_{\min} \equiv z_c$ between full-connectivity geometry and angular-spectrum sampling, governed by $N_{F,n} = d_f^2 / (\lambda D)$ across sweeps in $d_f \in \{6\lambda, 12\lambda\}$ and $L \in \{1, 3, 5, 8\}$ layers.
  - **Full $1000\times 1000$ 11-class system:** Trained on GPU over 80,000 training and 11,000 test images (6 epochs), achieving **90.63% overall accuracy** (**94.50%** on adversarial/altered class X) with Wirtinger gradient verified to **$4.49 \times 10^{-16}$** against `autograd`.
  - **Fabrication & alignment tolerances:** Evaluated without retraining under discrete phase quantization, etching depth errors, lateral misalignment, and axial spacing shifts ($\Delta D/D \propto 1/\sqrt{N}$, only **0.10%** sensitivity at $1000\times 1000$). Backed by a 55-page **LaTeX** thesis, `pytest` suite, and interactive KaTeX slides.
---

Reproducción numérica, validación física y desarrollo teórico completo de **Redes Neuronales Difractivas ($\text{D}^2\text{NN}$) en el visible**, basado en Chen et al. (*Engineering* 7, 2021) como proyecto final de Óptica:

- **Propagación escalar de Fourier:** Implementación mediante la integral de **Rayleigh–Sommerfeld** y el **espectro angular de banda limitada** (Matsushima & Shimobaba, 2009) para suprimir *aliasing* más allá de $z_c$, validado contra Fresnel analítico en apertura cuadrada (**0.04% error máximo**).
- **Escalamiento por número de Fresnel neuronal:** Demostración de la identidad exacta $D_{\min} \equiv z_c$ entre conectividad total y muestreo espectral controlada por $N_{F,n} = d_f^2 / (\lambda D)$, validada en barridos de $d_f \in \{6\lambda, 12\lambda\}$ y $L \in \{1, 3, 5, 8\}$ capas.
- **Sistema completo $1000\times 1000$ (11 clases):** Entrenamiento en GPU (80,000 imágenes de entrenamiento y 11,000 de prueba), alcanzando **90.63% de precisión global** (**94.50%** en clase X), con gradiente complejo de **Wirtinger** verificado a **$4.49 \times 10^{-16}$** frente a `autograd`.
- **Tolerancias de fabricación y montaje:** Evaluación sin reentrenar ante cuantización discreta, error de grabado, desalineación lateral y separación axial ($\Delta D/D \propto 1/\sqrt{N}$, apenas **0.10%** en $1000\times 1000$), acompañado de tesina de 55 páginas en **LaTeX**, pruebas `pytest` y presentación interactiva.
