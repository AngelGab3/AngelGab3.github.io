---
title_es: MOVA · Sillódromo & Robótica de Control (TMR)
title_en: MOVA · Sillódromo & TMR Robotics Control
summary_es: Interfaz de control para silla asistida (MediaPipe + OpenCV + Arduino USB serial + voz) e ingeniería de PCBs personalizadas con ESP32 para robots autónomos del Torneo Mexicano de Robótica.
summary_en: Head-tracking & facial-gesture wheelchair control interface (MediaPipe + OpenCV + Arduino serial + speech queue) alongside custom ESP32 PCB design for autonomous robots at TMR.
category: hardware
date: "Ene 2025 – Mayo 2026"
order: 8
featured: false
formula: 'u(t) = K_p e + K_i \!\int\! e\,dt + K_d \dot{e}'
sim: pcb-signal
cover: /media/projects/tmr-robotics-control/cover.png
cover_position: center
gallery:
  - /media/projects/tmr-robotics-control/cover.png
  - /media/projects/tmr-robotics-control/movement.png
  - /media/projects/tmr-robotics-control/interacciones.png
  - /media/projects/tmr-robotics-control/rearmovement.png
tags:
  - MediaPipe
  - ESP32
  - Custom PCB
  - Embedded Control
github: https://github.com/AngelGab3/sillodromo-chair-control
secondary_repo: https://www.youtube.com/watch?v=VdZCxBv-NX8
secondary_label_es: Video de Participación TMR
secondary_label_en: TMR Demonstration Video
body_en: |
  Embedded control systems, assistive robotics, and custom hardware engineering led under **Dr. Alejandra Hernández Sánchez**:

  ### MOVA · Sillódromo Chair Control

  - **Hands-free vision control:** Uses **MediaPipe** facial landmark tracking and **OpenCV** with geometric/temporal calibration rules to translate head movements and facial gestures into wheelchair driving commands, Alexa voice triggers, and communication phrases.
  - **Dual-camera & serial actuation:** Front camera handles facial tracking while an optional rear camera provides backup visibility; commands dispatch over **USB serial** to an **Arduino** chair controller alongside a queued speech audio output.

  ### Mexican Robotics Tournament (TMR)

  - **Hardware Architecture:** Electronics & Control Systems Lead for autonomous robots, evolving from Arduino prototypes to **custom PCBs** powered by **ESP32** microcontrollers, integrated sensor arrays, and optimized power distribution.
---

Ingeniería de sistemas embebidos, robótica asistida y diseño de hardware bajo la asesoría de la **Dra. Alejandra Hernández Sánchez**:

### MOVA · Control de Silla Sillódromo

- **Control manos libres por visión:** Interfaz basada en **MediaPipe**, **OpenCV** y reglas geométricas/temporales calibradas que transforma movimientos de cabeza y gestos faciales en comandos de conducción, órdenes habladas para Alexa y frases de comunicación.
- **Actuación serial y doble cámara:** La cámara frontal procesa los puntos faciales mientras una cámara trasera opcional ofrece vista de apoyo en reversa; la interfaz envía comandos por **puerto serial USB** hacia un controlador **Arduino** y gestiona una cola de audio hablado.

### Torneo Mexicano de Robótica (TMR)

- **Arquitectura de hardware:** Como **líder de electrónica y sistemas de control**, diseño de electrónica para robots autónomos pasando de prototipos en Arduino a **tarjetas PCB personalizadas** con **ESP32**, arreglos de sensores y distribución optimizada de potencia.
