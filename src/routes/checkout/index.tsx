import { X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

import {
  Button,
  Container,
  InputField,
  Section,
  Separator,
  SelectField,
} from "@/components/ui";
import { useAuth } from "@/contexts/auth.context";
import { useCart } from "@/contexts/cart.context";
import { formatPrice } from "@/lib/utils";
import { createOrder } from "@/services/order.service";

const countryOptions = [
  { value: "AR", label: "Argentina" },
  { value: "BO", label: "Bolivia" },
  { value: "BR", label: "Brasil" },
  { value: "CL", label: "Chile" },
  { value: "CO", label: "Colombia" },
  { value: "CR", label: "Costa Rica" },
  { value: "CU", label: "Cuba" },
  { value: "DO", label: "República Dominicana" },
  { value: "EC", label: "Ecuador" },
  { value: "SV", label: "El Salvador" },
  { value: "GT", label: "Guatemala" },
  { value: "HT", label: "Haití" },
  { value: "HN", label: "Honduras" },
  { value: "MX", label: "México" },
  { value: "NI", label: "Nicaragua" },
  { value: "PA", label: "Panamá" },
  { value: "PY", label: "Paraguay" },
  { value: "PE", label: "Perú" },
  { value: "PR", label: "Puerto Rico" },
  { value: "UY", label: "Uruguay" },
  { value: "VE", label: "Venezuela" },
];

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  if (!cart || !cart.items.length) {
    navigate("/");
    return null;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!cart) return;

    setLoading(true);
    try {
      const formData = new FormData(e.currentTarget);

      const order = await createOrder(formData);
      navigate(`/order-confirmation/${order.id}`);
      clearCart();
    } catch (error) {
      console.error("Failed to create order:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Section className="bg-muted-background">
      <Container>
        <div className="flex flex-col gap-12 max-w-2xl mx-auto lg:max-w-none lg:flex-row">
          <div className="flex-grow">
            <h2 className="text-[length:var(--font-size-4-5)] leading-7 font-medium mb-4">
              Resumen de la orden
            </h2>
            <div className="border border-border rounded-xl bg-background flex flex-col">
              {cart?.items?.map((item) => (
                <div
                  key={item.productId}
                  className="flex gap-6 p-6 border-b border-border"
                >
                  <div className="w-20 rounded-xl bg-muted-background">
                    <img
                      src={item.imgSrc}
                      alt={item.title}
                      className="w-full aspect-square object-contain"
                    />
                  </div>
                  <div className="flex flex-col justify-between flex-grow">
                    <h3 className="text-[length:var(--font-size-3-5)] leading-5">
                      {item.title}
                    </h3>
                    <div className="flex gap-4 items-center self-end text-[length:var(--font-size-3-5)] leading-5 font-medium">
                      <p>{item.quantity}</p>
                      <X className="w-4 h-4" />
                      <p>{formatPrice(item.price)}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="flex justify-between p-6 text-base leading-6 font-medium">
                <p>Total</p>
                <p>{formatPrice(cart?.totals.grandTotal || 0)}</p>
              </div>
            </div>
          </div>
          <form
            className="flex-grow lg:order-[-1] lg:max-w-4xl"
            onSubmit={handleSubmit}
          >
            <fieldset>
              <legend className="text-lg leading-7 font-medium mb-6">
                Información de contacto
              </legend>
              <InputField
                label="Correo electrónico"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={user?.email}
                readOnly={Boolean(user)}
              />
            </fieldset>
            <Separator className="my-6" />
            <fieldset>
              <legend className="text-lg leading-7 font-medium mb-6">
                Información de envío
              </legend>
              <div className="flex flex-col gap-6">
                <InputField
                  label="Nombre"
                  name="firstName"
                  required
                  autoComplete="given-name"
                />
                <InputField
                  label="Apellido"
                  name="lastName"
                  required
                  autoComplete="family-name"
                />
                <InputField
                  label="Compañia"
                  name="company"
                  autoComplete="organization"
                />
                <InputField
                  label="Dirección"
                  name="address"
                  required
                  autoComplete="street-address"
                />
                <InputField
                  label="Ciudad"
                  name="city"
                  required
                  autoComplete="address-level2"
                />
                <SelectField
                  label="País"
                  name="country"
                  options={countryOptions}
                  placeholder="Seleccionar país"
                  required
                />
                <InputField
                  label="Provincia/Estado"
                  name="state"
                  required
                  autoComplete="address-level1"
                />
                <InputField
                  label="Código Postal"
                  name="postalCode"
                  required
                  autoComplete="postal-code"
                />
                <InputField
                  label="Teléfono"
                  name="phone"
                  required
                  autoComplete="tel"
                />
              </div>
            </fieldset>
            <Button size="xl" className="w-full mt-6" disabled={loading}>
              {loading ? "Procesando..." : "Confirmar Orden"}
            </Button>
          </form>
        </div>
      </Container>
    </Section>
  );
}
