---
title_es: Redes Neuronales Difractivas (D²NN)
title_en: Diffractive Deep Neural Networks (D²NN)
summary_es: Reproducción numérica y análisis teórico de redes neuronales ópticas de solo fase mediante espectro angular de banda limitada (Rayleigh–Sommerfeld) y cálculo de Wirtinger.
summary_en: Numerical reproduction and theoretical analysis of visible-wavelength phase-only diffractive neural networks via band-limited angular spectrum propagation and Wirtinger calculus.
category: physics
date: "2025"
order: 3
featured: true
formula: 'U(z) = \mathcal{F}^{-1}\{H_{\mathrm{BL}}\,\mathcal{F}\{U_0 e^{i\Phi}\}\}'
sim: diffraction
tags:
  - Fourier Optics
  - PyTorch
  - Wirtinger Calculus
  - LaTeX
github: https://github.com/AngelGab3/Final_Project_Optics_Difractive_Neural_Networks
metrics_es:
  - "< 0.04% error vs. Fresnel analítico"
  - "Espectro angular banda limitada"
  - "Gradientes complejos de Wirtinger"
metrics_en:
  - "< 0.04% error vs. analytical Fresnel"
  - "Band-limited angular spectrum"
  - "Wirtinger complex backpropagation"
body_en: |
  Numerical reproduction, physical validation, and full theoretical derivation of **Visible-Wavelength Diffractive Deep Neural Networks ($\text{D}^2\text{NN}$)**, based on Chen et al. (*Engineering* 7, 2021):

  - **Scalar Fourier propagation:** Implemented with the **Rayleigh–Sommerfeld** diffraction integral and **band-limited angular spectrum** (Matsushima & Shimobaba, 2009) to eliminate aliasing in near-field propagation.
  - **Neuron Fresnel-number scaling:** Proved that the full-connectivity condition ($D_{\min} \equiv z_c$) matches the angular spectrum sampling limit, governed by $N_{F,n} = d_f^2 / (\lambda D)$.
  - **Numerical propagator validation:** Verified against analytical Fresnel integrals on square apertures (**< 0.04% max error**) and exact on-axis Rayleigh–Sommerfeld solutions.
  - **Training & formal write-up:** Backpropagation through complex diffraction layers using **Wirtinger calculus** over phase-only masks ($\Phi \in [0,\pi]$), documented in a full **LaTeX** thesis and interactive presentation.
---

Reproducción numérica, validación física y desarrollo teórico completo de **Redes Neuronales Difractivas ($\text{D}^2\text{NN}$) en el visible**, basado en Chen et al. (*Engineering* 7, 2021) como proyecto final de Óptica:

- **Propagación escalar de Fourier:** Implementación mediante la integral de **Rayleigh–Sommerfeld** y el **espectro angular de banda limitada** (Matsushima & Shimobaba, 2009) para evitar *aliasing* en campo cercano.
- **Escalamiento por número de Fresnel neuronal:** Análisis del criterio de conectividad total ($D_{\min} \equiv z_c$) y equivalencia óptica controlada por $N_{F,n} = d_f^2 / (\lambda D)$.
- **Validación numérica rigurosa:** Comparación contra soluciones analíticas de Fresnel en apertura cuadrada (**< 0.04% error máximo**) y campo exacto en eje de Rayleigh–Sommerfeld.
- **Entrenamiento y documentación formal:** Optimización de máscaras de **solo fase** ($\Phi \in [0,\pi]$) mediante gradientes complejos (**cálculo de Wirtinger**), acompañada de tesina completa en **LaTeX** y presentación interactiva.
