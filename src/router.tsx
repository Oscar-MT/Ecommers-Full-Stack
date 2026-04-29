import { createBrowserRouter } from "react-router";

import { ContainerLoader } from "./components/ui";
import Cart from "./routes/cart";
import { action as clearCartAction } from "./routes/cart/clear-cart";
import { action as removeItemAction } from "./routes/cart/remove-item";
import { action as updateItemAction } from "./routes/cart/update-item";
import Category from "./routes/category";
import { loader as categoryLoader } from "./routes/category/loader";
import Checkout from "./routes/checkout";
import Home from "./routes/home";
import { loader as homeLoader } from "./routes/home/loader";
import Login from "./routes/login";
import { action as loginAction } from "./routes/login/login-action";
import { action as logoutAction } from "./routes/logout/logout-action";
import NotFound from "./routes/not-found";
import OrderConfirmation from "./routes/order-confirmation";
import Product from "./routes/product";
import { loader as productLoader } from "./routes/product/loader";
import Root from "./routes/root";
import { loader as rootLoader } from "./routes/root/loader";
import Signup from "./routes/signup";
import { action as signupAction } from "./routes/signup/signup-action";

const router = createBrowserRouter([
  {
    id: "root",
    element: <Root />,
    loader: rootLoader,
    children: [
      {
        index: true,
        element: <Home />,
        loader: homeLoader,
        HydrateFallback: ContainerLoader,
      },
      {
        path: "/:category",
        element: <Category />,
        loader: categoryLoader,
        HydrateFallback: ContainerLoader,
        errorElement: <NotFound />,
      },
      {
        path: "/products/:id",
        element: <Product />,
        loader: productLoader,
        errorElement: <NotFound />,
        HydrateFallback: ContainerLoader,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/cart/update-item",
        action: updateItemAction,
      },
      {
        path: "/cart/remove-item",
        action: removeItemAction,
      },
      {
        path: "/cart/clear-cart",
        action: clearCartAction,
      },
      {
        path: "/checkout",
        element: <Checkout />,
      },
      {
        path: "/order-confirmation/:orderId",
        element: <OrderConfirmation />,
      },
      {
        path: "/login",
        element: <Login />,
        action: loginAction,
      },
      {
        path: "/signup",
        element: <Signup />,
        action: signupAction,
      },
      {
        path: "/logout",
        action: logoutAction,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
