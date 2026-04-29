import { ComponentType } from "react";
import {
  ActionFunction,
  ActionFunctionArgs,
  createBrowserRouter,
  LoaderFunction,
  LoaderFunctionArgs,
} from "react-router";

import { ContainerLoader } from "./components/ui";
import NotFound from "./routes/not-found";

type RouteModule = {
  default?: ComponentType;
  clientLoader?: (args: LoaderFunctionArgs) => ReturnType<LoaderFunction>;
  clientAction?: (args: ActionFunctionArgs) => ReturnType<ActionFunction>;
} & Record<string, unknown>;

function convert<M extends RouteModule>(m: M) {
  const { clientLoader, clientAction, default: Component, ...rest } = m;
  return {
    ...rest,
    loader: clientLoader,
    action: clientAction,
    Component,
  };
}

const router = createBrowserRouter([
  {
    id: "root",
    lazy: () => import("./routes/root").then(convert),
    children: [
      {
        index: true,
        lazy: () => import("./routes/home").then(convert),
        HydrateFallback: ContainerLoader,
      },
      {
        path: "/:category",
        lazy: () => import("./routes/category").then(convert),
        HydrateFallback: ContainerLoader,
        errorElement: <NotFound />,
      },
      {
        path: "/products/:id",
        lazy: () => import("./routes/product").then(convert),
        errorElement: <NotFound />,
        HydrateFallback: ContainerLoader,
      },
      {
        path: "/cart",
        lazy: () => import("./routes/cart").then(convert),
      },
      {
        path: "/cart/update-item",
        lazy: () => import("./routes/cart/update-item").then(convert),
      },
      {
        path: "/cart/remove-item",
        lazy: () => import("./routes/cart/remove-item").then(convert),
      },
      {
        path: "/cart/clear-cart",
        lazy: () => import("./routes/cart/clear-cart").then(convert),
      },
      {
        path: "/checkout",
        lazy: () => import("./routes/checkout").then(convert),
      },
      {
        path: "/order-confirmation/:orderId",
        lazy: () => import("./routes/order-confirmation").then(convert),
      },
      {
        path: "/login",
        lazy: () => import("./routes/login").then(convert),
      },
      {
        path: "/signup",
        lazy: () => import("./routes/signup").then(convert),
      },
      {
        path: "/logout",
        lazy: () => import("./routes/logout/logout-action").then(convert),
      },
      {
        path: "*",
        lazy: () => import("./routes/not-found").then(convert),
      },
    ],
  },
]);

export default router;
