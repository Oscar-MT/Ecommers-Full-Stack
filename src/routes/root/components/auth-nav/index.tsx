import { Link, useRouteLoaderData, Form } from "react-router";

import { Button, Container } from "@/components/ui";

import { loader as rootLoader } from "../../loader";

export default function AuthNav() {
  const { user } = useRouteLoaderData<typeof rootLoader>("root-node")!;

  return (
    <div className="bg-black text-white text-sm font-medium">
      <Container className="h-10 flex justify-end items-center">
        <nav aria-label="Autenticación de usuario">
          <ul className="flex items-center gap-4">
            {user ? (
              <>
                <li>
                  <Link to="/profile/update">Bienvenido {user.email}</Link>
                </li>
                <li>
                  <Form method="post" action="/logout">
                    <Button variant="ghost" className="text-white">
                      Cerrar sesión
                    </Button>
                  </Form>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    to="/login"
                    className="no-underline hover:underline hover:decoration-white hover:underline-offset-2"
                  >
                    Iniciar sesión
                  </Link>
                </li>
                <li>
                  <Link
                    to="/signup"
                    className="no-underline hover:underline hover:decoration-white hover:underline-offset-2"
                  >
                    Crear una cuenta
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </Container>
    </div>
  );
}
