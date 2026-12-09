---
title_es: Gota Poblana — Control Adaptativo de pH
title_en: Gota Poblana — Adaptive pH Water Control
summary_es: Monitoreo y dosificación adaptativa de pH para maximizar la eficacia del cloro (HOCl) con ESP32-S3, Flutter, MQTT y simulador determinista de firmware. 2.º lugar estatal Hackatón Puebla 2026.
summary_en: Adaptive pH monitoring and dosing to maximize active chlorine (HOCl) efficacy with ESP32-S3, Flutter, MQTT/WebSocket, and a deterministic firmware simulator. 2nd place (state level) Hackatón Puebla 2026.
category: hardware
date: "Noviembre 2026"
order: 1
featured: true
badge_es: "2.º Lugar Estatal · Hackatón Puebla 2026"
badge_en: "2nd Place State Level · Hackatón Puebla 2026"
formula: '\alpha_{\mathrm{HOCl}} = \left(1 + 10^{\mathrm{pH}-\mathrm{p}K_a(T)}\right)^{-1}'
sim: hocl-control
cover: /media/projects/gota-poblana/cover.jpg
cover_position: center
gallery:
  - /media/projects/gota-poblana/cover.jpg
  - /media/projects/gota-poblana/electronica.jpg
  - /media/projects/gota-poblana/eficacia_hocl.jpg
  - /media/projects/gota-poblana/control_vs_onoff.jpg
  - /media/projects/gota-poblana/app_inicio_oscuro.jpg
  - /media/projects/gota-poblana/app_datos.jpg
tags:
  - ESP32-S3
  - Flutter
  - MQTT
  - Adaptive Control
  - NOM-127
github: https://github.com/RoshTzsche/gota_poblana
secondary_repo: https://github.com/AngelGab3/gota_poblana
secondary_label_es: Fork en AngelGab3
secondary_label_en: Fork on AngelGab3
instagram: https://www.instagram.com/p/Df8mtqQo9PG/
metrics_es:
  - "Ventana NOM-127: pH 6.5 – 8.5"
  - "Lazo pulso–espera–aprende sin internet"
  - "Simulador determinista HIL en Dart"
metrics_en:
  - "NOM-127 compliance: pH 6.5 – 8.5"
  - "Offline pulse–wait–learn control"
  - "Deterministic HIL firmware simulator"
body_en: |
  Built with **Equipo Pulse** (Jesús, Gabriel, Melanie, and Rosh) for **Hackatón Puebla 2026 — Sistemas Inteligentes para la Cloración y Monitoreo de la Calidad del Agua** (Agua de Puebla / Gobierno de la Ciudad), winning **2nd place**: an end-to-end offline monitoring and **adaptive pH control** system engineered to maximize chlorine disinfection efficiency.

  ### Chemical-Physics Model & Adaptive Control

  - **Active chlorine ($\mathrm{HOCl}$) fraction:** Free chlorine partitions between hypochlorous acid ($\mathrm{HOCl}$, active disinfectant) and hypochlorite ($\mathrm{OCl}^-$) according to pH and temperature:

  $$\alpha_{\mathrm{HOCl}} = \frac{1}{1 + 10^{\,\mathrm{pH} - \mathrm{p}K_a(T)}}, \qquad \mathrm{p}K_a(T) = \frac{3000}{T} - 10.0686 + 0.0253\,T$$

  - **Asymmetric dosing under NOM-127-SSA1-2021:** Because only acid can be added without overshoot, the controller targets safe regulation inside the **6.5 – 8.5** pH compliance window.
  - **Pulse–wait–learn control loop:** **ESP32-S3** firmware delivers bounded micro-pulses (`PULSO`), waits through mixing dynamics (`MEZCLA`), estimates the tank's local pH sensitivity ($\hat{s}$), and adapts subsequent dosing steps.
  - **Contract & deterministic simulator:** Cross-platform **Flutter** client (Android, Linux, Web) communicating over **MQTT/WebSocket** (`agua/<node>/...`), backed by a deterministic **ESP32-S3 firmware simulator** (`simulador_esp32.dart`) reproducing two-point pump flow calibration $V = q\cdot(t - t_0)$, network latency, fault injection, and unit/integration test suites.
---

Proyecto desarrollado con el **Equipo Pulse** (Jesús, Gabriel, Melanie y Rosh) para el **Hackatón Puebla 2026 — Sistemas Inteligentes para la Cloración y Monitoreo de la Calidad del Agua** (Agua de Puebla / Gobierno de la Ciudad), obteniendo el **2.º lugar**: un sistema completo de monitoreo y **control adaptativo de pH** para optimizar la desinfección con cloro libre sin conexión a internet.

### Modelo Físico-Químico y Control Adaptativo

- **Eficacia del cloro libre ($\mathrm{HOCl}$):** El cloro libre se reparte entre ácido hipocloroso ($\mathrm{HOCl}$, especie desinfectante) e ion hipoclorito ($\mathrm{OCl}^-$) en función de la temperatura y el pH:

$$\alpha_{\mathrm{HOCl}} = \frac{1}{1 + 10^{\,\mathrm{pH} - \mathrm{p}K_a(T)}}, \qquad \mathrm{p}K_a(T) = \frac{3000}{T} - 10.0686 + 0.0253\,T$$

- **Restricción asimétrica y norma NOM-127-SSA1-2021:** Solo se puede dosificar ácido para reducir el pH dentro de la ventana segura **6.5 – 8.5** sin sobrepasar el umbral.
- **Lazo pulso–espera–aprende:** El firmware en **ESP32-S3** ejecuta micro-pulsos acotados (`PULSO`), espera la mezcla (`MEZCLA`), estima en línea la sensibilidad local del tanque ($\hat{s}$) y ajusta la dosis siguiente manteniendo un historial seguro.
- **Arquitectura app ↔ firmware + simulador:** App multiplataforma en **Flutter** (Android, Linux y Web) conectada por **MQTT sobre WebSocket** (`agua/<nodo>/...`) y equipada con un **simulador determinista de ESP32-S3** (`simulador_esp32.dart`) que replica regla por regla los rechazos, retardos de red, calibración de caudal $V = q\cdot(t - t_0)$ y pruebas de hardware.
