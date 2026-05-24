# Gravynt — Static site (HTML / CSS / JS)

Versión 100% estática de la landing, sin React, TanStack ni build step.

## Estructura
- `index.html` — markup completo de la página
- `styles.css` — sistema visual (tokens, layout, animaciones)
- `main.js` — i18n (ES / EN / PT), render dinámico, partículas del hero (Canvas 2D), reveal on scroll, formulario de contacto y switch de idioma
- `assets/gravynt-logo.png` — logo

## Cómo correrlo
Abrí `index.html` directamente en el navegador, o servilo con cualquier servidor estático:

```bash
# Python
python3 -m http.server 8080 -d static

# Node
npx serve static
```

Luego abrí http://localhost:8080

## Formulario de contacto
Se envía vía `https://formsubmit.co/ajax/hello.gravynt@gmail.com`. La primera vez que se envíe un mensaje, FormSubmit pide confirmar el destinatario por email (paso único).

## Notas
- El fondo animado del hero (GRV-01) es Canvas 2D liviano — no requiere Three.js.
- El i18n persiste en `localStorage` bajo `grv-lang`.
- Sin dependencias externas excepto Google Fonts (Space Grotesk + JetBrains Mono).
