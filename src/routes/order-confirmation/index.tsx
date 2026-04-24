import { useParams } from "react-router";

import { Container } from "@/components/ui";

export default function OrderConfirmation() {
  const { orderId } = useParams<{ orderId: string }>();

  return (
    <section className="py-12 sm:py-14 lg:py-16">
      <Container>
        <h1 className="mb-2 font-medium text-accent-foreground">
          ¡Muchas gracias por tu compra!
        </h1>
        <p className="mb-2 text-4xl font-bold leading-9">
          Tu orden está en camino
        </p>
        <p className="mb-12 text-muted-foreground">
          Llegaremos a la puerta de tu domicilio lo antes posible
        </p>
        <p className="mb-2 text-sm font-medium leading-5">
          Código de seguimiento
        </p>
        <p className="text-sm font-medium leading-5 text-accent-foreground">
          {orderId}
        </p>
      </Container>
    </section>
  );
}
