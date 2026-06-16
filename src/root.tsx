import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

// import { ThemeProvider } from "./providers/theme-provider";
import "./index.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <meta charSet="UTF-8" />
        <link rel="icon" type="image/svg+xml" href="/fullstock.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>FullStock | Inicio</title>
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return (
    // <ThemeProvider storageKey="fullstock-ui-theme">
    <Outlet />
    // </ThemeProvider>
  );
}
