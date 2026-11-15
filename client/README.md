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
- `/cart`: carrito de compras del usuario autenticado.
- `/login`: inicio de sesión para clientes y administradores.
- `/register`: creación de cuentas de cliente.
- `/admin`: cantidad de productos e importe acumulado de pedidos pagados.
- `/admin/productos`: búsqueda, creación y edición de productos.
- `/admin/categorias`: búsqueda, creación y edición de categorías.
- `/admin/pedidos`: consulta de pedidos, filtros por cliente, número, estado y fecha, y detalle de sus artículos.

Los formularios del admin se abren en modales. Los errores de validación aparecen debajo de cada campo y los avisos se muestran con Sonner.

## Organización

Dentro de `src`:

- `pages`: las vistas de la tienda y del admin.
- `components/common`: botones, campos, tablas, modales, avisos y otros componentes reutilizables.
- `components/admin`: componentes propios del panel.
- `components/store`: componentes de la tienda.
- `layouts`: estructura de la tienda y del panel de administración.
- `hooks`: lógica compartida de filtros y modales.
- `redux`: store y slices de autenticación, carrito, productos, categorías y pedidos.
- `config`: constantes y navegación del admin.
- `utils`: funciones para mostrar precios, fechas y paginación.
- `styles/global.css`: estilos base de la página.

## Cómo escribir los componentes

Los formularios usan `useState`. Sus funciones de validación están en el mismo archivo, fuera del componente.

Cada componente tiene su CSS junto al JSX cuando necesita estilos propios. Las clases usan nombres como `product-form__heading` o `button--primary`, para identificar a qué componente pertenecen.

Los imports van juntos, en este orden: CSS, dependencias y archivos locales.

## Librerías

- React Router: navegación entre vistas.
- Redux Toolkit y React Redux: estado compartido de la aplicación.
- Redux Persist: conserva el usuario y el token al recargar.
- Axios: peticiones a la API desde los slices.
- Lucide React: iconos.
- Sonner: notificaciones temporales.
- clsx: clases CSS condicionales.

## Autenticación

Login y registro usan Axios y guardan el token recibido en Redux. Después, `fetchUser` consulta `/me` con ese token y guarda los datos del usuario. Los formularios usan `loading` para esperar y muestran los errores con Sonner.

Redux Persist conserva únicamente `user` y `token` en `localStorage`, bajo la clave `persist:auth`, y los recupera al recargar. Al cerrar sesión, `clearUser()` limpia ambos valores.

El backend valida el token y los permisos. Las cuentas ADMIN pueden acceder al panel; el registro crea cuentas USER.

## Carrito

El carrito carga los artículos con `GET /cart/items`. Permite cambiar cantidades y eliminar productos. Desde `/payment`, confirmar la compra crea una orden con `POST /orders/checkout` y muestra su confirmación.

## Comprobar el proyecto

```bash
npm run lint
npm run build
```

Para usar otra dirección de API, configurá `VITE_API_URL`. El proxy de Vite solo funciona durante el desarrollo.
