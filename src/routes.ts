import type { RouteConfig } from "@react-router/dev/routes";

export default [
  {
    id: "root-node",
    file: "./routes/root/index.tsx",
    children: [
      {
        index: true,
        file: "./routes/home/index.tsx",
      },
      {
        path: "/:category",
        file: "./routes/category/index.tsx",
      },
      {
        path: "/products/:id",
        file: "./routes/product/index.tsx",
      },
      {
        path: "/cart",
        file: "./routes/cart/index.tsx",
      },
      {
        path: "/cart/update-item",
        file: "./routes/cart/update-item.ts",
      },
      {
        path: "/cart/remove-item",
        file: "./routes/cart/remove-item.ts",
      },
      {
        path: "/cart/clear-cart",
        file: "./routes/cart/clear-cart.ts",
      },
      {
        path: "/chat/message",
        file: "./routes/chat/message.ts",
      },
      {
        path: "/checkout",
        file: "./routes/checkout/index.tsx",
      },
      {
        path: "/order-confirmation/:orderId",
        file: "./routes/order-confirmation/index.tsx",
      },
      {
        path: "/profile/update",
        file: "./routes/profile/index.tsx",
      },
      {
        path: "/login",
        file: "./routes/login/index.tsx",
      },
      {
        path: "/signup",
        file: "./routes/signup/index.tsx",
      },
      {
        path: "/logout",
        file: "./routes/logout/index.ts",
      },
      {
        path: "*",
        file: "./routes/not-found/index.tsx",
      },
    ],
  },
] satisfies RouteConfig;
