# TUKU — landing multipágina

**Sitio desplegado (GitHub Pages):** https://ceaelis222-glitch.github.io/tuku-landing-page/

Prototipo académico (HCI for UX Design). HTML, CSS y JavaScript puros; sin librerías.

## Páginas (carpeta `pages/`)
| Página | Para quién | Contenido |
|---|---|---|
| index.html | todos | portada, "lo que TUKU nunca hace", elegir rol |
| mi-panel.html | adulto mayor | alerta pendiente, pasos tras reportar, historial |
| verificar.html | adulto mayor | revisar un mensaje (con ejemplos) y reportar fraude |
| aprender.html | adulto mayor y familiar | consejos (se pueden imprimir) |
| configuracion.html | adulto mayor | familiares, monto, qué ve la familia (vista previa), pausa |
| registro.html | adulto mayor | cuenta, invitación y consentimiento |
| familia.html | familiar | rol, estado, seguimiento, mensajes, emergencia |
| analista.html | analista | cola de casos |

## JavaScript (carpeta `js/`)
- `data.js`: datos de ejemplo.
- `comun.js`: lo que usan todas las páginas (estado guardado, avisos, confirmaciones, accesibilidad, voz, menú, modo prueba).
- Un archivo por página: `panel.js`, `verificar.js`, `aprender.js`, `configuracion.js`, `registro.js`, `familia.js`, `analista.js`, `inicio.js`.

El estado se guarda en `localStorage` y se comparte entre páginas. El menú muestra solo las páginas del rol elegido.
Modo prueba: agregar `?prueba` a la dirección (el cronómetro sigue contando al cambiar de página).
