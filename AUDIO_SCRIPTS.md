# Clara MVP — Audio Scripts

All text spoken by Clara during guidance sessions.
Use these scripts to generate MP3 files with edge-tts for production quality audio.

---

## BCP — Pago de Servicios

### Screen 0 (Home BCP)

**Step 0 (bcp-s0-pay):**
Hola, soy Clara. Estamos en la página principal de tu banco. Voy a ayudarte a pagar un servicio. Primero, toca el botón que voy a resaltar.

### Screen 1 (Formulario de pago)

**Step 0 (bcp-s1-empresa):**
Este campo es para elegir a quién le vas a pagar. Si vas a pagar la luz, elige Luz del Sur. Si es el agua, elige Sedapal.

**Step 1 (bcp-s1-recibo):**
Aquí escribe el número de recibo. Lo encuentras impreso en tu boleta de cobro, generalmente arriba o en el centro del papel.

**Step 2 (bcp-s1-monto):**
Aquí puedes ver exactamente cuánto vas a pagar. Revisa que el número sea el correcto antes de continuar.

**Step 3 (bcp-s1-confirm):**
Este es el botón más importante. Cuando lo toques, tu banco enviará el pago. Verifica bien el monto antes de tocarlo. ¡Ya casi terminas!

---

## Tottus — Checkout

### Screen 0 (Carrito)

**Step 0 (tottus-s0-products):**
Aquí ves los productos que elegiste comprar. Revisa que sean los que querías antes de pagar.

**Step 1 (tottus-s0-total):**
Este es el monto total incluyendo el delivery. S/ 39.70 es lo que se cobrará a tu tarjeta.

**Step 2 (tottus-s0-pay-btn):**
Cuando estés lista, toca este botón para pasar a ingresar los datos de tu tarjeta.

### Screen 1 (Confirmar pedido)

**Step 0 (tottus-s1-address):**
Aquí aparece la dirección donde te van a entregar los productos. Verifica que sea tu casa.

**Step 1 (tottus-s1-card):**
Esta es la tarjeta con la que vas a pagar. Los asteriscos ocultan el número por seguridad — es normal.

**Step 2 (tottus-s1-confirm):**
Al tocar aquí, confirmas la compra y los productos llegarán a tu casa. No hay vuelta atrás después de esto, así que revisa bien.

---

## AFP Habitat — Consulta de Saldo

### Screen 0 (Login)

**Step 0 (afp-s0-dni):**
Aquí escribe los 8 números de tu DNI, el documento de identidad. Lo encuentras en tu carnet amarillo.

**Step 1 (afp-s0-password):**
Escribe tu clave secreta. Esta clave solo la debes saber tú. No la compartas con nadie, ni con tu familia.

**Step 2 (afp-s0-login-btn):**
Cuando hayas escrito tu DNI y tu clave, toca aquí para entrar a ver tu saldo de jubilación.

### Screen 1 (Saldo)

**Step 0 (afp-s1-balance):**
Este número grande es todo el dinero que tienes ahorrado para tu jubilación. S/ 48,320 soles. Este dinero es tuyo y lo has estado acumulando con tu trabajo.

**Step 1 (afp-s1-history):**
Si quieres ver cómo ha crecido tu dinero con el tiempo, toca aquí. Pero si solo querías consultar tu saldo, ya terminaste. ¡Todo está bien!

---

## Cómo generar archivos MP3 con Edge-TTS

### Instalación

```bash
pip install edge-tts
```

### Voz recomendada

`es-PE-AlexNeural` — voz masculina peruana natural
`es-PE-CamilaNeural` — voz femenina peruana natural (recomendada para Clara)

### Comandos de generación

```bash
# BCP Screen 0
edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Hola, soy Clara. Estamos en la página principal de tu banco. Voy a ayudarte a pagar un servicio. Primero, toca el botón que voy a resaltar." --write-media public/audio/bcp-s0-step0.mp3

# BCP Screen 1
edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Este campo es para elegir a quién le vas a pagar. Si vas a pagar la luz, elige Luz del Sur. Si es el agua, elige Sedapal." --write-media public/audio/bcp-s1-step0.mp3

edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Aquí escribe el número de recibo. Lo encuentras impreso en tu boleta de cobro, generalmente arriba o en el centro del papel." --write-media public/audio/bcp-s1-step1.mp3

edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Aquí puedes ver exactamente cuánto vas a pagar. Revisa que el número sea el correcto antes de continuar." --write-media public/audio/bcp-s1-step2.mp3

edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Este es el botón más importante. Cuando lo toques, tu banco enviará el pago. Verifica bien el monto antes de tocarlo. ¡Ya casi terminas!" --write-media public/audio/bcp-s1-step3.mp3

# Tottus Screen 0
edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Aquí ves los productos que elegiste comprar. Revisa que sean los que querías antes de pagar." --write-media public/audio/tottus-s0-step0.mp3

edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Este es el monto total incluyendo el delivery. S/ 39.70 es lo que se cobrará a tu tarjeta." --write-media public/audio/tottus-s0-step1.mp3

edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Cuando estés lista, toca este botón para pasar a ingresar los datos de tu tarjeta." --write-media public/audio/tottus-s0-step2.mp3

# Tottus Screen 1
edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Aquí aparece la dirección donde te van a entregar los productos. Verifica que sea tu casa." --write-media public/audio/tottus-s1-step0.mp3

edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Esta es la tarjeta con la que vas a pagar. Los asteriscos ocultan el número por seguridad — es normal." --write-media public/audio/tottus-s1-step1.mp3

edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Al tocar aquí, confirmas la compra y los productos llegarán a tu casa. No hay vuelta atrás después de esto, así que revisa bien." --write-media public/audio/tottus-s1-step2.mp3

# AFP Screen 0
edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Aquí escribe los 8 números de tu DNI, el documento de identidad. Lo encuentras en tu carnet amarillo." --write-media public/audio/afp-s0-step0.mp3

edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Escribe tu clave secreta. Esta clave solo la debes saber tú. No la compartas con nadie, ni con tu familia." --write-media public/audio/afp-s0-step1.mp3

edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Cuando hayas escrito tu DNI y tu clave, toca aquí para entrar a ver tu saldo de jubilación." --write-media public/audio/afp-s0-step2.mp3

# AFP Screen 1
edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Este número grande es todo el dinero que tienes ahorrado para tu jubilación. 48 mil 320 soles. Este dinero es tuyo y lo has estado acumulando con tu trabajo." --write-media public/audio/afp-s1-step0.mp3

edge-tts --voice es-PE-CamilaNeural --rate=-10% --text "Si quieres ver cómo ha crecido tu dinero con el tiempo, toca aquí. Pero si solo querías consultar tu saldo, ya terminaste. ¡Todo está bien!" --write-media public/audio/afp-s1-step1.mp3
```

### Para producción: reemplazar Web Speech API

Si decides usar MP3 en lugar de la voz del sistema, reemplaza el `speak()` en `useAudio.js`
para usar `new Audio('/audio/step-id.mp3').play()` en lugar de `SpeechSynthesisUtterance`.

---

*Generado para Clara MVP — ULIMA Innovación Digital 2026*
