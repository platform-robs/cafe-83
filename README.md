# Café 83

Web app para cafetería, pensada para celular: ofertas, menú, registro con QR, puntos, premios, cobro y reportes. Usa HTML, CSS y JavaScript, con Google Sheets y Apps Script como base de datos.

## Archivos

| Archivo | Función | ¿Se sube a GitHub? |
|---|---|---|
| `index.html` | Ofertas, registro, menú, transferencia y baja | Sí |
| `cliente.html` | Puntos, cumpleaños y escaneo de QR | Sí |
| `admin.html` | Cobro, canje e ingresos (con PIN) | Sí |
| `style.css` | Diseño y modo oscuro | Sí |
| `app.js` | URL de Apps Script, cuenta bancaria y funciones comunes | Sí |
| `tema.js` | Interruptor de modo oscuro | Sí |
| `config.js` | Número de WhatsApp para bajas | Sí |
| `panel.js` | Cumpleaños y promos de temporada | Sí |
| `Code.gs` | Servidor | No, se pega en Apps Script |

## Instalación desde cero

### 1. Base de datos y Apps Script
1. Crea una hoja de cálculo de Google y copia su ID (lo que está entre `/d/` y `/edit`).
2. En script.google.com crea un proyecto y pega `Code.gs`.
3. Pon tu ID en `SpreadsheetApp.openById('...')`.
4. En Configuración del proyecto elige la zona horaria de Ciudad de México y crea la propiedad `PIN`.
5. Ejecuta `setup` y después `actualizar`. Autoriza los permisos.
6. Implementar > Nueva implementación > Aplicación web. Ejecutar como: tú. Acceso: cualquier persona.
7. Copia la URL que termina en `/exec`.

### 2. Sitio
1. En `app.js` pega la URL en `API` y tus datos en `CUENTA`.
2. En `config.js` revisa `WHATSAPP_BAJA` (52 + 10 dígitos).
3. Sube los archivos a GitHub y activa Settings > Pages.
4. El panel está en `TU-SITIO/admin.html`.

GitHub Pages sirve para pruebas. Para operar un negocio real, publica el repositorio en un servicio como Cloudflare Pages o Netlify, revisando sus condiciones.

## Pestañas de la hoja

| Pestaña | Columnas |
|---|---|
| CLIENTES | id, nombre, cumpleaños, teléfono, correo, compras, puntos, bebida favorita, acepta promos, fecha de cambio, temporada enviada, cumple enviado |
| VENTAS | fecha, cliente, producto, costo, método de pago, canje |
| BEBIDAS | bebida, chico, mediano, grande, extra grande |
| EXTRAS | extra, costo |
| OFERTAS | título, detalle |
| MENSAJES | tipo, nombre, mensaje |

No cambies el orden de las columnas ni el nombre de las pestañas. En MENSAJES conserva los tipos `cumpleaños` y `temporada`.

## Uso diario

- **Menú y ofertas:** edita BEBIDAS, EXTRAS y OFERTAS; recarga la página.
- **Cobro:** busca al cliente (o deja vacío), agrega bebidas, elige el método de pago y envía o no el ticket. WhatsApp requiere pulsar "enviar".
- **Promos:** cambia el nombre y mensaje de temporada en MENSAJES. `{nombre}` se sustituye por el del cliente.
- **Bajas:** busca al cliente y pulsa "Quitar promociones".

## Programa de puntos

- 1 punto por cada $10 pagados, redondeando hacia abajo en cada compra.
- Con 83 puntos: bebida favorita con extras hasta $83, o $83 de descuento en compras mayores a $83.
- Un canje por compra. Se descuentan 83 puntos y los sobrantes se conservan.
- Los puntos vencen tras 6 meses sin compras. El premio no se cambia por dinero.

## Versiones de los archivos

El número `?v=` obliga al navegador a descargar el archivo nuevo.

| Archivo | Versión actual | Se referencia en |
|---|---|---|
| `style.css` | v=4 | index, cliente, admin |
| `tema.js` | v=2 | index, cliente, admin |
| `app.js` | v=5 | index, cliente, admin |
| `config.js` | v=1 | index, cliente |
| `panel.js` | v=1 | admin |

**Cada vez que modifiques un archivo `.js` o `.css`:**
1. Sube su número en todos los HTML de la tabla (por ejemplo, `v=5` a `v=6`).
2. En `app.js`, anota también `// Versión 6` en la primera línea.
3. Actualiza esta tabla.
4. Sube juntos el archivo y los HTML.

Los HTML no llevan número: pueden tardar unos minutos en actualizarse. Usa el historial (**History**) de GitHub para ver o recuperar cambios.

**Si cambias `Code.gs`:** guarda y ve a Implementar > Administrar implementaciones > editar > Nueva versión. Así la URL se conserva.

## Problemas comunes

| Problema | Solución |
|---|---|
| No aparecen las pestañas | Ejecuta `setup` y `actualizar`; revisa el ID |
| El teléfono muestra la versión anterior | Sube el `?v=` y prueba en incógnito |
| "PIN incorrecto" | Revisa la propiedad `PIN` |
| "Sin conexión" | Revisa la URL `/exec` y que el acceso sea "cualquier persona" |
| "Falta el mensaje" | Revisa la pestaña MENSAJES |

## Seguridad y privacidad

- No escribas el PIN en ningún archivo y usa uno largo.
- Quien conozca un teléfono o ID puede ver el primer nombre, puntos, cumpleaños y bebida favorita.
- Falta un aviso de privacidad completo revisado por un profesional.
- El correo de Apps Script tiene un límite diario de envíos.
