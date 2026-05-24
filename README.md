# Clara — Asistente de accesibilidad digital

MVP desarrollado por el Equipo 8 para el curso de Innovación Digital — ULIMA 2026-1.

**Problema que resuelve:** personas con baja visión que no pueden usar apps bancarias o de compras sin ayuda de otra persona. Clara las guía paso a paso con voz, resaltando cada elemento de la pantalla en el momento exacto.

---

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

Abre `http://localhost:5173` en el navegador. Funciona mejor en Chrome (la voz usa la API nativa del sistema).

---

## Cómo hacer la demo

La app corre dentro de un mockup de celular (puedes cambiar entre iOS y Android con los botones de arriba).

**Flujo sugerido para presentar:**

1. **Home screen** — muestra la pantalla de bienvenida de Clara y toca "Comenzar"
2. **Selector de escenario** — elige uno de los tres casos
3. **Activa a Clara** — toca el ícono flotante de Clara en la pantalla del celular
4. **Navega con los botones** — usa Siguiente / Anterior en el overlay de Clara; cada paso resalta el elemento correspondiente y lo narra en voz alta
5. **Cambia de escenario** — usa el botón de volver para probar otro

### Los tres escenarios

| Escenario | Qué simula | Pasos |
|-----------|-----------|-------|
| **BCP** | Pago de servicios (luz, agua) | Elegir empresa → número de recibo → confirmar monto → pagar |
| **Tottus** | Checkout de compras online | Revisar carrito → confirmar dirección → pagar |
| **AFP Habitat** | Consulta de saldo de jubilación | Login con DNI → ver saldo → historial |

**Tip para la presentación:** empieza por BCP porque es el caso más familiar para todos y muestra bien cómo funciona Clara. AFP es el más impactante visualmente porque el número grande del saldo ayuda a entender el problema de accesibilidad.

---

## Estructura del proyecto

```
src/
  screens/
    bcp/        — flujo BCP (pago de servicios)
    tottus/     — flujo Tottus (checkout)
    afp/        — flujo AFP Habitat (saldo)
  components/
    ClaraOverlay  — panel de guía con botones siguiente/anterior
    ClaraIcon     — ícono flotante para activar a Clara
    PhoneMockup   — el frame del celular
  hooks/
    useClaraGuide — lógica de pasos y resaltado
    useAudio      — text-to-speech con la API del navegador
```

---

## Tests

```bash
npm test
```

---

## Audio en producción

La voz actual usa la Web Speech API del navegador (gratis, sin setup). Si quieren generar archivos MP3 con voz peruana más natural, ver `AUDIO_SCRIPTS.md` — tiene todos los scripts listos para `edge-tts`.
