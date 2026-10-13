
 
 
 Crear un usuario

El front todavía no tiene pantalla de login, así que el usuario se crea con la API (Thunder Client o Postman). En todos los requests con body, usá Body → JSON.

Registrar usuario

POST http://localhost:4002/api/v1/auth/register
json
{
  "firstname": "Test",
  "lastname": "User",
  "email": "usuario@ejemplo.com",
  "password": "1234",
  "role": "USER"
}

Responde { "access_token": "eyJ..." }. Copiá ese token.

El campo role es obligatorio (USER o ADMIN). Si falta, da error 500.

Login (si el usuario ya existe)

POST http://localhost:4002/api/v1/auth/authenticate
json
{
  "email": "usuario@ejemplo.com",
  "password": "1234"
}

El token vence a las 24 horas. Después hay que pedir uno nuevo con el login.

 Agregar un producto al carrito (para tener algo que ver)

Estos requests llevan el token en Auth → Bearer.

POST http://localhost:4002/cart/items
json
{
  "productId": 1,
  "quantity": 2
}
GET http://localhost:4002/cart muestra el carrito.


Frontend

En la carpeta client:

npm install
npm run dev

Abrí http://localhost:5173.

Como todavía no hay login en el front, guardá el token a mano: en el navegador abrí la consola (F12 → Console) y ejecutá:

js
localStorage.setItem('bambu-token', 'PEGAR_EL_TOKEN_ACA')

Recargá la página. Tendría que aparecer el carrito con los productos agregados.

El front le pide los datos al back a través de /api. El proxy de vite.config.js lo redirige a http://localhost:4002. Por eso esto solo funciona con npm run dev y con el backend encendido.

Qué se puede probar en el carrito
+ / − para cambiar la cantidad (el back valida el stock).
Eliminar para sacar un producto.
Finalizar compra para crear la orden y pagarla (/orders/checkout y /orders/pay/{id}). Descuenta el stock y vacía el carrito.

cosas que debo agregar el tema de extras en el resumen de compra, como envio y descuentos.
