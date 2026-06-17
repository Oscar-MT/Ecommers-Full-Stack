import { useState } from "react";
import { Link, Outlet, ScrollRestoration } from "react-router";

import { Button, Container, Input, Section, Separator } from "@/components/ui";
import ChatWidget from "@/routes/chat/index";

import AuthNav from "./components/auth-nav";
import HeaderMain from "./components/header-main";

export { loader } from "./loader";

export default function Root() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Suscripción exitosa");
      setEmail("");
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr_auto] bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background">
        <AuthNav />
        <HeaderMain />
      </header>
      <main>
        <Outlet />
      </main>
      <ChatWidget />
      <footer className="border-t border-border">
        <Container>
          <Section className="flex flex-col gap-8 lg:flex-row">
            <div className="flex grow flex-wrap gap-x-8 gap-y-4">
              <ul className="flex basis-40 flex-1 flex-col gap-6 text-sm text-muted-foreground">
                <li className="font-medium text-foreground">Tienda</li>
                <li>
                  <Link to="/polos">Polos</Link>
                </li>
                <li>
                  <Link to="/tazas">Tazas</Link>
                </li>
                <li>
                  <Link to="/stickers">Stickers</Link>
                </li>
              </ul>
              <ul className="flex basis-40 flex-1 flex-col gap-6 text-sm text-muted-foreground">
                <li className="font-medium text-foreground">Compañía</li>
                <li>
                  <Link to="/quienes-somos">Quienes somos</Link>
                </li>
                <li>
                  <Link to="/terminos">Términos y condiciones</Link>
                </li>
                <li>
                  <Link to="/privacidad">Privacidad</Link>
                </li>
              </ul>
              <ul className="flex basis-40 flex-1 flex-col gap-6 text-sm text-muted-foreground">
                <li className="font-medium text-foreground">Conecta</li>
                <li>
                  <Link to="/contacto">Contáctanos</Link>
                </li>
                <li>
                  <Link to="https://www.facebook.com/" target="_blank">
                    Facebook
                  </Link>
                </li>
                <li>
                  <Link to="https://www.instagram.com/" target="_blank">
                    Instagram
                  </Link>
                </li>
              </ul>
            </div>
            <div className="max-w-md text-sm">
              <p className="mb-6 font-medium">Suscríbete a nuestro boletín</p>
              <p className="mb-2 text-muted-foreground">
                Recibe las últimas ofertas y descuentos en tu correo
                semanalmente.
              </p>
              <form className="flex gap-2" onSubmit={handleSubmit}>
                <Input
                  type="email"
                  aria-label="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  placeholder="ejemplo@mail.com"
                />
                <Button
                  size="lg"
                  variant="secondary"
                  type="submit"
                  disabled={isLoading}
                >
                  {isLoading ? "Enviando..." : "Suscribirse"}
                </Button>
              </form>
            </div>
          </Section>
          <Separator orientation="horizontal" decorative={true} />
          <small className="block py-6 text-center text-sm text-muted-foreground">
            Todos los derechos reservados © Full Stock
          </small>
        </Container>
      </footer>
      <ScrollRestoration />
    </div>
  );
}
