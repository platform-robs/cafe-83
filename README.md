# Plantilla: web app para cafetería (proyecto Café 83)

Web app pensada para celular, sin descargas: ofertas, menú, registro con QR, programa de puntos, cobro, promociones y reportes. Hecha con HTML, CSS, JavaScript, Google Sheets y Google Apps Script, con el código en GitHub.

## Contenido
1. Cómo replicar el proyecto
2. Instalación
3. Personalización por cliente
4. Manual del cliente
5. Manual del administrador
6. Mantenimiento y versiones
7. Problemas comunes
8. Antes de entregar a un cliente
9. Prompt para generar el proyecto

## 1. Cómo replicar el proyecto
- **Copiar esta plantilla (recomendado):** obtienes el mismo código. Solo cambias los datos del negocio.
- **Usar el prompt de la sección 9:** la IA escribe código nuevo. Cumplirá las mismas especificaciones, pero no será idéntico y hay que probarlo completo.

## 2. Instalación

### Archivos
| Archivo | Función | Destino |
|---|---|---|
| `index.html` | Ofertas, registro, menú, pago y baja | GitHub |
| `cliente.html` | Puntos, cumpleaños y escáner QR | GitHub |
| `admin.html` | Cobro, canje e ingresos | GitHub |
| `manual.html` | Manual, con acceso desde el panel | GitHub |
| `style.css` | Diseño y modo oscuro | GitHub |
| `app.js` | URL del servidor, cuenta bancaria y funciones comunes | GitHub |
| `tema.js` | Interruptor de modo oscuro | GitHub |
| `config.js` | WhatsApp de bajas | GitHub |
| `panel.js` | Cumpleaños y promos de temporada | GitHub |
| `Code.gs` | Servidor | Apps Script |

Usa para cada cliente su propia cuenta de Google, hoja, proyecto de Apps Script, repositorio y PIN.

### A. Base de datos y servidor
1. En Google Drive crea una hoja de cálculo. Copia su ID: lo que está entre `/d/` y `/edit`.
2. Entra a script.google.com, crea un proyecto y pega todo `Code.gs`.
3. Sustituye `PEGA_AQUI_EL_ID_DE_TU_HOJA` por el ID.
4. En Configuración del proyecto elige la zona horaria del negocio.
5. En Propiedades de la secuencia de comandos crea `PIN` con una clave larga.
6. Selecciona `setup` y pulsa Ejecutar. Autoriza los permisos (si aparece el aviso: Configuración avanzada > continuar).
7. Ejecuta `actualizar`. Agrega las columnas de promociones y la pestaña MENSAJES.
8. Implementar > Nueva implementación > Aplicación web. Ejecutar como: **yo**. Acceso: **cualquier persona**.
9. Copia la URL que termina en `/exec`.

### B. Sitio
1. En `app.js` pega la URL en `API` y los datos bancarios en `CUENTA`.
2. En `config.js` pon el WhatsApp de bajas (52 + 10 dígitos).
3. Crea un repositorio en GitHub, sube los archivos y activa Settings > Pages (rama `main`, carpeta raíz).
4. Para un negocio real, conecta el repositorio a un servicio como Cloudflare Pages o Netlify (revisa sus condiciones). GitHub Pages es adecuado para pruebas.
5. Si compras un dominio, vincúlalo en ese servicio y configura los DNS que te indique.

### C. Pestañas de la hoja
| Pestaña | Columnas, en este orden |
|---|---|
| CLIENTES | id, nombre, cumpleaños, teléfono, correo, compras, puntos, bebida favorita, acepta promos, fecha de cambio, temporada enviada, cumple enviado |
| VENTAS | fecha, cliente, producto, costo, método de pago, canje |
| BEBIDAS | bebida, chico, mediano, grande, extra grande |
| EXTRAS | extra, costo |
| OFERTAS | título, detalle |
| MENSAJES | tipo, nombre, mensaje |

No cambies nombres ni orden. En BEBIDAS, deja vacío el tamaño que no se venda.

### D. Prueba de entrega
- Registra un cliente con y sin promos; descarga y envía el QR.
- Escanea el QR y busca también por teléfono.
- Haz ventas en efectivo y transferencia; revisa VENTAS y CLIENTES.
- Junta 83 puntos y prueba los dos canjes.
- Abre los dos tableros, el reporte de ingresos y el modo oscuro en un teléfono.

## 3. Personalización por cliente
| Qué cambiar | Dónde |
|---|---|
| Nombre del negocio | Textos de los HTML, `config.js`, `panel.js` y `Code.gs` (correos, ticket y mensajes iniciales) |
| Colores | Variables al inicio de `style.css`, botones del modo oscuro al final y `theme-color` en los HTML |
| Menú, extras, ofertas y mensajes | Google Sheets |
| Meta y tope del premio | `META` y `TOPE` en `Code.gs`; también el número 83 en `app.js`, `admin.html` e `index.html` |
| Pesos por punto | `total/10` en `Code.gs` y los textos |
| Prefijo del país | `wa.me/52` en `admin.html` y `panel.js`; número en `config.js` |

Busca "83" y "Café 83" en todos los archivos antes de entregar. Para otro país revisa además moneda, teléfono de 10 dígitos y leyes de datos.

## 4. Manual del cliente
1. **Entrar:** abre el enlace del café. Puedes agregarlo a la pantalla de inicio desde el menú del navegador.
2. **Registrarte:** toca "Registrarme gratis", llena tus datos, lee las reglas y el uso de datos, y acepta. Las promos son opcionales.
3. **Guardar tu QR:** descarga la imagen o envíala a tu correo (revisa spam).
4. **Ver tus puntos:** entra a "Mis puntos" y escribe tu teléfono o ID, o escanea tu QR.
5. **Ganar puntos:** muestra tu QR al pagar. Ganas 1 punto por cada $10.
6. **Canjear:** con 83 puntos pide tu bebida favorita gratis (con extras, hasta $83) o $83 de descuento en compras mayores a $83.
7. **Pagar por transferencia:** toca "Copiar número de cuenta" y confirma el titular.
8. **Dejar de recibir promos:** toca "Cancelar suscripción" y envía el WhatsApp.

**Reglas:** un canje por compra; se descuentan 83 puntos y el resto se conserva; los puntos nuevos se ganan sobre lo pagado; vencen tras 6 meses sin compras; el premio no se cambia por dinero.

## 5. Manual del administrador
Entra en `TU-SITIO/admin.html` con el PIN. No compartas el PIN fuera del personal autorizado y cierra la página al terminar.

**Cobrar**
1. Busca por ID, teléfono o QR. Si no es cliente registrado, deja el campo vacío.
2. Elige bebida, tamaño y extras; toca "Agregar al ticket".
3. Si tiene premio, elige el canje.
4. Elige efectivo o transferencia.
5. Toca correo, WhatsApp o "No enviar ticket". Cualquiera de los tres guarda la venta.
6. En WhatsApp, abre el enlace y pulsa enviar.

No hay botón para anular ventas. Ante un error, corrige las filas en VENTAS y los puntos y compras en CLIENTES.

**Promociones** (se abren desde el Menú del panel)
- **Cumpleaños de la semana:** hoy y los próximos 6 días. Envía solo a quien aceptó promos.
- **Temporada:** cambia nombre y mensaje en MENSAJES; todos quedan pendientes. `{nombre}` se reemplaza solo.
- "Enviada" se marca al tocar WhatsApp; usa "Desmarcar" si no lo enviaste.
- **Bajas:** al recibir el mensaje, busca al cliente y toca "Quitar promociones".

**Reportes:** abre Menú > "Ver ingresos", elige el año y toca un mes. Muestra total, bebida más y menos vendida (entre las que tuvieron ventas).

## 6. Mantenimiento y versiones
- El número `?v=` en los HTML obliga a descargar de nuevo los archivos `.js` y `.css`. Al modificar uno, sube su número en todos los HTML que lo usan.
- Anota la versión en la primera línea de `app.js`.
- Si cambias `Code.gs`: Implementar > Administrar implementaciones > editar > **Nueva versión**. La URL se conserva.
- Antes de cambiar algo, haz copia de la hoja. GitHub guarda el historial del código.

## 7. Problemas comunes
| Problema | Solución |
|---|---|
| No aparecen las pestañas | Ejecuta `setup` y `actualizar`; revisa el ID |
| "Acción no válida" | Publica una nueva versión de Apps Script y compara la URL con `API` |
| Columnas de promos vacías | Igual que el anterior |
| El teléfono muestra algo viejo | Sube el `?v=` y prueba en incógnito |
| "Sin conexión" | Revisa la URL `/exec` y el acceso |
| "PIN incorrecto" | Revisa la propiedad `PIN` |
| "Falta el mensaje" | Revisa los tipos en MENSAJES |
| La cámara no abre | Usa HTTPS y permite la cámara |

## 8. Antes de entregar a un cliente
- Publica un aviso de privacidad completo, revisado por un profesional.
- Explica que quien conozca un teléfono o ID puede ver primer nombre, puntos, cumpleaños y favorita.
- WhatsApp no es automático; el sistema no emite facturas.
- El correo y Apps Script tienen cuotas diarias. El QR por correo se genera con el servicio externo api.qrserver.com.

## 9. Prompt para generar el proyecto

Sustituye lo que está entre corchetes y pégalo completo.

````text
Actúa como desarrollador senior y diseñador UX/UI. Crea una web app para la cafetería [NOMBRE], en español, para [PAÍS] (prefijo [52]), pensada primero para celular, limpia, muy estética y fácil de usar, sin instalar nada. Usa HTML, CSS y JavaScript sin framework, publicada desde GitHub, con Google Sheets como base de datos y Google Apps Script independiente (openById) como servidor. Entrega los archivos completos: index.html, cliente.html, admin.html, style.css, app.js (URL del servidor y cuenta bancaria), tema.js, config.js (WhatsApp de bajas en una variable), panel.js, Code.gs y README.md.

DISEÑO: verde #123c32, fondo menta #f1f6f2, mostaza #f2b441, coral #d9573b. Títulos en Bricolage Grotesque y texto en fuente del sistema. Tarjetas redondeadas, botones grandes tipo píldora, menú fijo inferior en la principal. Modo oscuro en las tres páginas con interruptor deslizante sin iconos ni emojis, recordado en el dispositivo y según el sistema la primera vez.

PÁGINA PRINCIPAL: carrusel automático con todas las filas de OFERTAS (sin ofertas de ejemplo; ocultarlo si no hay). Tarjeta de registro que abre un formulario en ventana emergente. Menú desde BEBIDAS (bebida, chico, mediano, grande, extra grande) y costos desde EXTRAS. Botón que copia el número de cuenta y muestra "Cuenta copiada" y el titular. Botón para cancelar suscripción a promos por WhatsApp.

REGISTRO: nombre, primer apellido, día y mes de nacimiento, WhatsApp de 10 dígitos y correo. ID: 3 primeras letras del nombre + 1 del apellido + últimos 4 dígitos, sin acentos (Juan Pérez 5512345678 = JUAP5678); si se repite, agregar -2. No permitir teléfono duplicado. Mostrar las reglas y el uso de datos (cuenta, puntos, QR, tickets y promociones; no se venden), casilla obligatoria de aceptación y casilla opcional y desmarcada para promos por WhatsApp. Al terminar, ventana con ID y QR (enlace a cliente.html?id=ID), botón para descargar la imagen y botón para enviarlo por correo.

PÁGINA DE CLIENTE: consultar por teléfono, ID o escaneo de QR con cámara. Mostrar primer nombre, ID, puntos de 83 con barra, faltantes, fecha de vencimiento, compras, bebida favorita y cuenta regresiva al cumpleaños en días, horas y minutos (sin segundos). Botón de baja.

PROGRAMA: 1 punto por cada $10 pagados, redondeo hacia abajo por compra. Con 83 puntos: bebida favorita gratis con extras hasta $83 (paga la diferencia) o $83 de descuento en compras mayores a $83. Un canje por compra; descuenta 83 y conserva sobrantes; puntos nuevos solo sobre lo pagado; vencen tras 6 meses sin compras; no se cambia por dinero.

ADMIN (sin enlace desde la principal, PIN validado en el servidor): buscar o escanear cliente, o vender sin cliente (PUBLICO). Ticket interactivo con bebidas, tamaños, extras y quitar líneas; canje; método de pago Efectivo o Transferencia obligatorio (Canje si el total es 0). Botones: cobrar y enviar por correo (automático), cobrar y enviar por WhatsApp (enlace wa.me prellenado) y No enviar ticket. Permitir correo o teléfono para no asociados. Tablero de cumpleaños de hoy y 6 días siguientes; tablero tipo tabla de promo de temporada solo para quienes aceptan, con estado enviada o pendiente, WhatsApp con mensaje definido, desmarcar y dar de baja; activar o quitar promos en la ficha. Hasta abajo, "Ver ingresos": gráfica mensual del año, selector de año y mes, total, bebida más y menos vendida.

HOJAS (en este orden): CLIENTES(id, nombre, cumpleaños, teléfono, correo, compras, puntos, bebida favorita, acepta promos, fecha de cambio, temporada enviada, cumple enviado); VENTAS(fecha, cliente, producto, costo, método de pago, canje), una fila por bebida; BEBIDAS; EXTRAS; OFERTAS(título, detalle); MENSAJES(tipo, nombre, mensaje) con tipos cumpleaños y temporada y comodín {nombre}. La favorita es la bebida más comprada. Al cambiar el nombre de temporada, todos quedan pendientes.

SEGURIDAD: precios, canje y puntos se calculan en el servidor; usar LockService; evitar ventas duplicadas con un identificador; validar y escapar datos; consulta pública sin correo ni teléfono; PIN en propiedades del script, nunca en el código. Incluir funciones setup (crea hojas y ejemplos) y actualizar (agrega columnas y MENSAJES sin borrar datos).

README: instalación paso a paso, manual de cliente y administrador, versiones ?v=, problemas comunes y límites. Prueba la lógica de puntos, canje y vencimiento, y di claramente qué no se probó.
````

## Actualizar datos desde el panel
`editor.js` agrega Menú > "Actualizar datos": bebidas, extras, ofertas, mensajes de promos y datos de contacto de clientes. Las ventas, puntos y compras no se editan desde ahí. Requiere publicar una nueva versión de `Code.gs`.

## Computadora y pantalla del local
En computadora (ancho de 1100 px o más, con mouse) se muestran promos, registro, menú, extras y un QR. En una TV o pantalla del local abre `TU-SITIO/?pantalla`: muestra todo sin desplazamiento, oculta el botón de registro y se actualiza cada 10 minutos. Archivo: `pantalla.js`.
