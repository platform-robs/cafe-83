**Café 83** es una página web pensada para el celular, que se usa como una app sin tener que descargar nada. Reúne en un solo lugar las ofertas, el menú, el programa de puntos y el pago por transferencia.

**Para el cliente**

- **Inicio:** un carrusel con tres ofertas y una invitación visible a registrarse.
- **Registro:** con sus datos obtiene un ID y un código QR que puede descargar o recibir por correo.
- **Menú:** bebidas con precios por tamaño y lista de extras, tomados de Google Sheets.
- **Pago:** un botón copia el número de cuenta y muestra el nombre del titular.
- **Mis puntos:** escaneando su QR o escribiendo su teléfono o ID, ve sus puntos, compras, bebida favorita y la cuenta regresiva para su cumpleaños. Gana 1 punto por cada $10.

**Para el administrador**

Es una página aparte, sin enlace desde la principal y protegida con PIN. Permite:

- Buscar clientes y registrar sus compras.
- Armar el ticket con bebidas, tamaños y extras, y enviarlo por correo o WhatsApp, o no enviarlo.
- Consultar los ingresos del año y de cada mes, con la bebida más y menos vendida.

**Diseño y tecnología**

El estilo es limpio, con verde oscuro, mostaza y coral, botones grandes y un menú fijo en la parte inferior de la pantalla principal. La página está preparada para publicarse en GitHub Pages, y los datos de clientes y ventas se guardan en Google Sheets mediante Google Apps Script.
