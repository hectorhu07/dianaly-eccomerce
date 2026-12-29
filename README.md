# DianaLy ecommerce — prototipo estático

Proyecto independiente del POS y de admin-dianaly. React + Vite, interfaz en español, importes de muestra en MXN. No utiliza sus bases de datos, credenciales ni APIs.

## Ejecutar

```sh
npm install
npm run dev
```

Vista local: http://127.0.0.1:4174/

```sh
npm run build
npm run preview
```

La carpeta `dist` es el sitio estático listo para subir al hosting, incluso por FTP. Las rutas usan hash, por lo que no requieren reglas especiales del servidor.

## Recorrido

- Inicio editorial, categorías, selección destacada y colección glow.
- Beneficios de compra con cuatro ilustraciones SVG propias, adaptados a móvil.
- Catálogo: categorías, marca y orden por precio.
- Novedades y ofertas con precios de demostración.
- Ficha: selección de tono, cantidad, favoritos y productos relacionados.
- Búsqueda en todo el catálogo.
- Favoritos y bolsa persistidos en el navegador.
- Bolsa lateral: cantidades, eliminación y cálculo ilustrativo de envío.
- Checkout simulado con validación de formulario; no solicita tarjeta ni envía datos.
- Carrusel de marcas sobre fondo rosa, sin marcos, con controles, gestos táctiles y avance automático que se pausa al interactuar (Moira, Beauty Creations, Pink Up, e.l.f. y KimChi Chic), página de la tienda y preguntas frecuentes.
- Banner de cursos en lugar del journal de inicio y página de cursos con tres opciones ilustrativas, sin inscripción real.
- Diseño adaptable, navegación móvil, teclado y movimiento reducido.

## Datos y material de muestra

`src/products.js` contiene el catálogo de demostración. No representa el inventario, precios, tonos disponibles o promociones reales de DianaLy. Envío $99 / gratis desde $999 son valores ilustrativos, editables en `src/main.jsx`.

El banner de cursos usa una fotografía de referencia de Unsplash, sin representar a las instructoras de la tienda. Las fotografías de productos y looks provienen de Moira Beauty, uno de los sitios de referencia proporcionados. Los logotipos se obtuvieron de los sitios de cada marca; las cinco marcas mostradas están presentes en el catálogo del POS consultado para esta maqueta. Se usan para la maqueta; confirmar permisos y reemplazar por material autorizado antes de una publicación comercial. Ver `ASSETS.json` para fuentes. La tipografía se sirve desde Google Fonts (DM Sans y Playfair Display).

Referencias de navegación y diseño: https://novedadessanti.com/, https://www.moirabeauty.com/, https://www.sallymexico.com/. El sitio tiene su propia composición y textos; no replica una tienda completa.

## Próxima etapa

Definir catálogo y precios reales, fotografías autorizadas, políticas, sucursales y tarifas de envío. Después conectar backend de ecommerce, inventario y pasarela de pago. El prototipo no crea pedidos reales ni sincroniza movimientos con el POS.

## Verificación del recorrido

Con el servidor local activo: `npm run test:browser`. La primera vez puede ser necesario `npx playwright install chromium`. Comprueba filtros, selección, persistencia, compra simulada, rutas y navegación móvil en 360, 390 y 768 px.
