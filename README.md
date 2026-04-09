# FullStock Frontend

## Descripción

FullStock es una tienda online para desarrolladores web, construida con **React**, **TypeScript** y **Vite**. El proyecto usa una arquitectura modular con providers y contextos para autenticación, carrito y tema, además de una experiencia responsive para catálogo, carrito, checkout y confirmación de orden.

Actualmente la aplicación tiene un enfoque **híbrido**:

- **Autenticación, carrito, ordenes, categoryy product** consumen un backend real mediante `fetch`.

---

## Estado actual de la integración

- [`src/services/cart.service.ts`](src/services/cart.service.ts) ahora consulta endpoints reales en `http://localhost:3000/api/cart`.
- [`src/services/auth.service.ts`](src/services/auth.service.ts) también usa endpoints reales para login, registro, sesión actual y logout.
- [`src/services/order.service.ts`](src/services/order.service.ts) crea y lista órdenes reales a través de `http://localhost:3000/api/orders`.
- Las peticiones autenticadas envían cookies de sesión con `credentials: "include"`.
- [`src/providers/cart-provider.tsx`](src/providers/cart-provider.tsx) obtiene el carrito del usuario autenticado y sincroniza cambios contra el backend.

La rama `feat/migrate-products` migra informacion sobre los productos disponible en la base de datos, facilitando que el usuario pueda observar todos los productos disponibles en la tienda. Como resultado:

- [`src/services/product.service.ts`](src/services/product.service.ts) ahora consume consulta de dos enpoints reales (`http://localhost:3000/api/products`) y (`http://localhost:3000/api/categories`)
- [`src/services/product.service.ts`](src/services/product.service.ts) ademas de consumir los enpoints creamos dos funciones para poder usar la informacion extraida del backend para usarla en nuestro fronted `getProductsByCategoryId` permite consumir el fetch para obtener la informacion de los productos principales (polos, tazas, stickers). Luego realizamos un filter que nos dara solamente el categoryId. Mientras que la funcion `getProductById` consume su fetch para devolver solamente un producto segun el id correspondiente.

La rama `feat/migrate-products` migra informacion sobre los productos disponible en la base de datos, facilitando que el usuario pueda observar todos los productos disponibles en la tienda. Como resultado:

- [`src/services/user.service.ts`](src/services//user.service.ts)ahora consulta a una endpoint real la cual es `http://localhost:3000/api/profile`. Esta endpoint permite a la funcion que consumira el fetch actualizar los datos del usuario (`email` y `password`)

> **Importante:** para que login, registro y carrito funcionen correctamente, el backend debe estar disponible en `http://localhost:3000`.

---

## Estructura del proyecto

```text
├── public/
│   └── images/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── icons/
│   │   └── ui/
│   ├── constants/
│   ├── contexts/
│   ├── lib/
│   ├── models/
│   ├── providers/
│   ├── routes/
│   ├── services/
│   ├── styles/
│   ├── main.tsx
│   ├── router.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Instalación

1. **Clona el repositorio**

   ```sh
   git clone <url-del-repo>
   cd <nombre-del-repo>
   ```

2. **Instala dependencias**

   ```sh
   npm install
   ```

3. **Asegura que el backend esté corriendo en `http://localhost:3000`**

4. **Ejecuta el proyecto en desarrollo**

   ```sh
   npm run dev
   ```

---

## Scripts principales

- `npm run dev` inicia el servidor de desarrollo con Vite.
- `npm run build` compila la aplicación para producción.
- `npm run lint` ejecuta ESLint.
- `npm run format` formatea el proyecto con Prettier.
- `npm run preview` sirve la build de producción localmente.

---

## Servicios y fuentes de datos

- **Autenticación:** [`src/services/auth.service.ts`](src/services/auth.service.ts) consume `/api/me`, `/api/login`, `/api/register` y `/api/logout`.
- **Carrito:** [`src/services/cart.service.ts`](src/services/cart.service.ts) consume `/api/cart`, `/api/cart/items/:productId` y `/api/cart/clear`.
- **Productos y categorías:** [`src/services/product.service.ts`](src/services/product.service.ts) y [`src/services/category.service.ts`](src/services/category.service.ts) product consume `/api/categories/:categoryId/products`, `/api/products/:id` y categories consume solamente `/api/categories`
- **Órdenes:** [`src/services/order.service.ts`](src/services/order.service.ts) simula la creación y consulta de órdenes.
- **Usuarios invitados:** [`src/services/user.service.ts`](src/services/user.service.ts) consume `http://localhost:3000/api/profile`

---

## Funcionalidades principales

- Catálogo de productos por categorías.
- Carrito persistido y sincronizado con backend.
- Checkout con resumen de orden e información de envío.
- Autenticación con sesión basada en cookies.
- Vista de confirmación de orden con código de seguimiento.
- Gestión de tema claro, oscuro y sistema.
- Rutas protegidas y manejo de error 404.

---

## Contextos y providers

- [`src/contexts/auth.context.ts`](src/contexts/auth.context.ts) expone el estado y acciones de autenticación.
- [`src/contexts/cart.context.ts`](src/contexts/cart.context.ts) expone el estado y acciones del carrito.
- [`src/contexts/theme.context.ts`](src/contexts/theme.context.ts) expone el estado del tema.
- [`src/providers/auth-provider.tsx`](src/providers/auth-provider.tsx) inicializa la sesión consultando el backend.
- [`src/providers/cart-provider.tsx`](src/providers/cart-provider.tsx) carga y sincroniza el carrito del usuario.

---

## Estilos

- El proyecto usa **CSS Modules** para estilos por ruta y componente.
- Se apoyan utilidades y componentes reutilizables para mantener consistencia visual.
- El tema visual se persiste localmente en el navegador.

---

## Notas de integración

- Se realizo la conexion con el backend [`src/services`], la llamada fue realizada usando el `fetch` a las APIS.
  En el archivo category.service.ts se agrego la funcion getAllCategories que permite capturar la informacion de la base de datos y retornar una data con la informacion del backend.
- Se realizo una integracion con el backend [`src/services`], usando la llamada fetch al enpoint (`http://localhost:3000/api/profile`), dentro del archivo user.service.ts utilizamos solo una funcion llamada `updateUser` que permite actualizar el email y password del usuario logeado

---

## Calidad de código

- ESLint está configurado en [`eslint.config.js`](eslint.config.js).
- El proyecto usa TypeScript con Vite y alias de importación para `src`.

---

## Créditos y licencia

Este proyecto es un template educativo para Codeable.  
Licencia: MIT.
