# FullStock Frontend

## Descripción

FullStock es una tienda online para desarrolladores web, construida con **React**, **TypeScript** y **Vite**. El proyecto usa una arquitectura modular con providers y contextos para autenticación, carrito y tema, además de una experiencia responsive para catálogo, carrito, checkout y confirmación de orden.

Actualmente la aplicación usa **React Router en modo server-side** y accede a PostgreSQL mediante **Prisma** desde los servicios server-side.

---

## Estado actual de la integración

- Los servicios en [`src/services`](src/services) consultan la base de datos con Prisma.
- [`src/db/prisma.server.ts`](src/db/prisma.server.ts) centraliza el cliente Prisma.
- Las migraciones viven en [`prisma/migrations`](prisma/migrations).
- El seed de desarrollo vive en [`prisma/seed.ts`](prisma/seed.ts) y se ejecuta con `npm run prisma:seed`.
- La sesión se mantiene con cookies desde React Router server-side.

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
│   ├── contexts/
│   ├── db/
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

3. **Prepara la base de datos**

   ```sh
   npm run prisma:migrate
   npm run prisma:seed
   npm run prisma:generate
   ```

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
- `npm run prisma:migrate` aplica migraciones Prisma en desarrollo.
- `npm run prisma:migrate:reset` reinicia la base local y reaplica migraciones.
- `npm run prisma:seed` carga datos iniciales con Prisma.
- `npm run prisma:generate` regenera Prisma Client.

---

## Servicios y fuentes de datos

- **Autenticación:** [`src/services/auth.service.server.ts`](src/services/auth.service.server.ts) consulta usuarios con Prisma y gestiona login/signup.
- **Perfil:** [`src/services/user.service.server.ts`](src/services/user.service.server.ts) actualiza email y password con Prisma.
- **Carrito:** [`src/services/cart.service.server.ts`](src/services/cart.service.server.ts) consulta y actualiza carritos con Prisma.
- **Productos y categorías:** [`src/services/product.service.ts`](src/services/product.service.ts) y [`src/services/category.service.ts`](src/services/category.service.ts) consultan catálogo con Prisma.
- **Órdenes:** [`src/services/order.service.server.ts`](src/services/order.service.server.ts) crea y consulta órdenes con Prisma.

---

## Funcionalidades principales

- Catálogo de productos por categorías.
- Carrito persistido en PostgreSQL.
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
- Los loaders/actions de React Router leen y actualizan datos desde los servicios server-side.

---

## Estilos

- El proyecto usa **CSS Modules** para estilos por ruta y componente.
- Se apoyan utilidades y componentes reutilizables para mantener consistencia visual.
- El tema visual se persiste localmente en el navegador.

---

## Notas de integración

- Los servicios server-side usan Prisma para leer y escribir en PostgreSQL.
- El seed inicial se ejecuta con `npm run prisma:seed`.

---

## Calidad de código

- ESLint está configurado en [`eslint.config.js`](eslint.config.js).
- El proyecto usa TypeScript con Vite y alias de importación para `src`.

---

## Créditos y licencia

Este proyecto es un template educativo para Codeable.  
Licencia: MIT.
# Ecommers-Full-Stack
