# Bambú Market

Frontend de la tienda y su panel de administración, hecho con React y CSS.

## Cómo ejecutarlo

Desde la carpeta `client`:

```bash
npm install
npm run dev
```

Abrí la dirección que muestra Vite en la terminal. Normalmente es `http://localhost:5173`.

La API debe estar funcionando en `http://localhost:4002`, con su base de datos configurada. Durante el desarrollo, Vite envía las consultas de `/api` a ese servidor.

## Vistas

- `/`: vista principal de la tienda.
- `/admin`: cantidad de productos e importe acumulado de pedidos pagados.
- `/admin/productos`: búsqueda, creación y edición de productos.
- `/admin/categorias`: búsqueda, creación y edición de categorías.
- `/admin/pedidos`: consulta de pedidos, filtros por cliente, número, estado y fecha, y detalle de sus artículos.

Los formularios se abren en modales. Los errores de validación aparecen debajo de cada campo. Los avisos de guardado se muestran con Sonner.

La lista de productos usa una sola consulta. El detalle se pide al editar un producto y las categorías se cargan al abrir su formulario. La búsqueda y la paginación se hacen con los datos cargados en el navegador.

## Organización

Dentro de `src`:

- `pages`: las vistas de la tienda y del admin.
- `components/common`: botones, campos, tablas, modales, avisos y otros componentes reutilizables.
- `components/admin`: componentes propios del panel.
- `components/store`: componentes de la tienda.
- `layouts`: estructura del panel, con sidebar y topbar.
- `hooks`: lógica compartida de consultas, filtros, modales y sesión.
- `services`: funciones que consultan o guardan datos en la API.
- `config`: constantes y navegación del admin.
- `utils`: funciones para mostrar precios, fechas y paginación.
- `styles/global.css`: estilos base de la página.

## Cómo escribir los componentes

Los formularios usan `useState`. Sus funciones de validación están en el mismo archivo, fuera del componente.

Cada componente tiene su CSS junto al JSX cuando necesita estilos propios. Las clases usan nombres como `product-form__heading` o `button--primary`, para identificar a qué componente pertenecen.

Los imports van juntos, en este orden: CSS, dependencias y archivos locales.

## Librerías

- React Router: navegación entre vistas.
- Lucide React: iconos.
- Sonner: notificaciones temporales.
- clsx: clases CSS condicionales.

## Sesión

El inicio de sesión lo gestiona otra parte del proyecto. El cliente lee el token de `localStorage` usando la clave definida en `config/constants.js` y lo envía a la API.

El backend exige permisos ADMIN para guardar productos o categorías y consultar pedidos. Tener un token guardado no garantiza esos permisos.

Pendiente: corregir la condición de acceso en `App.jsx`, que actualmente está invertida.

## Comprobar el proyecto

```bash
npm run lint
npm run build
```

Para usar otra dirección de API, configurá `VITE_API_URL`. El proxy de Vite solo funciona durante el desarrollo.
