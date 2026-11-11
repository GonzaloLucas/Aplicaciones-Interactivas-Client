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
- `redux`: store y slice de autenticación.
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
- Redux Toolkit y React Redux: estado compartido del usuario autenticado.
- Axios: consultas de autenticación a la API.
- Lucide React: iconos.
- Sonner: notificaciones temporales.
- clsx: clases CSS condicionales.

## Sesión

`redux/authSlice.js` contiene `fetchUser`, un `createAsyncThunk` que consulta `/me` con Axios. El slice guarda `user`, `loading` y `error`, usando los casos `pending`, `fulfilled` y `rejected`.

`redux/store.js` configura el store y el estado inicial de `authSlice` recupera el usuario guardado al recargar. `main.jsx` conecta Redux a React con `Provider`. `App` y los formularios usan `useSelector` y `useDispatch` directamente.

Login y registro hacen sus POST con Axios desde `authSlice`. Después de obtener el token, cada formulario despacha `fetchUser(token)` para completar la sesión. `loading` cubre ambos pasos y los formularios lo leen desde Redux; los errores se guardan en `error` y se muestran mediante los toast existentes. `getUser` y `logout` también están en el slice y se encargan de leer y eliminar los datos guardados. `.unwrap()` permite que los formularios reciban los errores y mantengan sus mensajes y redirecciones.

El formulario de `/login` envía el correo y la contraseña a `/api/v1/auth/authenticate`. No guarda la contraseña.

- Una cuenta ADMIN entra al panel.
- Una cuenta USER entra a la tienda.
- Sin sesión, entrar a `/admin` lleva al login.
- Cerrar sesión elimina los datos guardados y vuelve a la tienda.

El token y el usuario se guardan en `localStorage` con las claves `bambu-token` y `bambu-user`. El usuario completo se obtiene desde `/api/v1/auth/me` después del login o registro y se restaura al recargar. Sus claves están en `config/constants.js`. La API sigue validando el token y los permisos en cada operación.

El login y el registro devuelven solo `access_token`. Después se consulta `GET /api/v1/auth/me` con el token para obtener el rol de la cuenta autenticada. Este endpoint requiere sesión y devuelve `id`, `email`, `firstName`, `lastName` y `role`, sin contraseña ni hash. El frontend usa el rol para navegar; el backend controla los permisos reales.

El registro usa `/api/v1/auth/register` con nombre, apellido, correo y contraseña. La API crea cuentas USER y devuelve un token para iniciar la sesión automáticamente. El formulario comprueba que la contraseña tenga al menos 8 caracteres y coincida con su confirmación.

Las cuentas ADMIN deben estar configuradas en el backend; el registro público no permite elegir ese rol. La recuperación de contraseña todavía no está implementada.

## Carrito

La vista de carrito consulta `GET /cart`, permite cambiar cantidades con `PUT /cart/items/{productId}`, eliminar productos con `DELETE /cart/items/{productId}` y cerrar la compra con `POST /orders/checkout` y `POST /orders/pay/{id}`.

Si querés probarla sin flujo completo desde el front, podés iniciar sesión por API y guardar manualmente el token en `localStorage` con la clave `bambu-token`, luego abrir `http://localhost:5173/cart`.

## Comprobar el proyecto

```bash
npm run lint
npm run build
```

Para usar otra dirección de API, configurá `VITE_API_URL`. El proxy de Vite solo funciona durante el desarrollo.
