import { Link } from "react-router";

import { Button, Container, Section } from "@/components/ui";

export default function NotFound() {
  return (
    <Container>
      <Section className="flex items-center justify-center">
        <div className="text-center">
          <p className="text-base font-semibold leading-6 text-accent-foreground">
            404
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-[3.75rem] sm:leading-none">
            Página no encontrada
          </h1>
          <p className="mt-6 text-lg font-medium leading-7 text-muted-foreground sm:text-xl sm:leading-8">
            No pudimos encontrar la página que estás buscando.
          </p>
          <Button className="mt-10" asChild size="xl">
            <Link to="/">Regresar al inicio</Link>
          </Button>
        </div>
      </Section>
    </Container>
  );
}
