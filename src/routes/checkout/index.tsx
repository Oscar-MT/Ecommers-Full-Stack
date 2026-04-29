import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate, useRouteLoaderData } from "react-router";
import { useFetcher } from "react-router";
import * as z from "zod";

import {
  Button,
  Container,
  InputField,
  Section,
  Separator,
  SelectField,
} from "@/components/ui";
import { formatPrice } from "@/lib/utils";
import { createOrder } from "@/services/order.service";

import { clientLoader as rootLoader } from "../root/loader";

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

const CheckoutSchema = z.object({
  email: z
    .string()
    .min(1, "El correo electrónico es requerido")
    .email("Correo electrónico inválido"),
  firstName: z.string().trim().nonempty("Nombre es obligatorio"),
  lastName: z.string().trim().nonempty("Apellido es obligatorio"),
  company: z
    .string()
    .trim()
    .transform((e) => (e === "" ? undefined : e))
    .optional(),
  address: z.string().trim().nonempty("Dirección es obligatoria"),
  city: z.string().trim().nonempty("Ciudad es obligatoria"),
  country: z.string().trim().nonempty("País es obligatorio"),
  state: z.string().trim().nonempty("Estado es obligatorio"),
  postalCode: z
    .string()
    .trim()
    .nonempty("Código postal es obligatorio")
    .length(5, "Código postal requiere 5 dígitos"),
  phone: z
    .string()
    .trim()
    .nonempty("Número de teléfono es obligatorio")
    .startsWith("+", "Número de teléfono debe iniciar con +")
    .length(12, "Número de teléfono invalido"),
});

type CheckoutFormData = z.infer<typeof CheckoutSchema>;

export default function Checkout() {
  const { user, cart } = useRouteLoaderData<typeof rootLoader>("root-node")!;
  const fetcher = useFetcher();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    setError,
    reset,
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(CheckoutSchema),
    mode: "onTouched",
  });

  if (!cart || !cart.items.length) {
    navigate("/");
    return null;
  }

  async function onSubmit(data: CheckoutFormData) {
    if (!cart) return;
    try {
      const formData = new FormData();
      for (const [key, value] of Object.entries(data)) {
        formData.append(key, value);
      }
      const order = await createOrder(formData);
      navigate(`/order-confirmation/${order.id}`);
      fetcher.submit({}, { method: "post", action: "/cart/clear-cart" });
    } catch (error) {
      reset({
        email: "",
        firstName: "",
        lastName: "",
        company: "",
        address: "",
        city: "",
        country: "",
        state: "",
        postalCode: "",
        phone: "",
      });
      setError("root", {
        message:
          error instanceof Error ? error.message : "Failed to create order",
      });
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
            onSubmit={handleSubmit(onSubmit)}
          >
            <fieldset>
              <legend className="text-lg leading-7 font-medium mb-6">
                Información de contacto
              </legend>
              <InputField
                label="Correo electrónico"
                type="email"
                required
                autoComplete="email"
                value={user?.email}
                readOnly={Boolean(user)}
                {...register("email")}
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
                  required
                  autoComplete="given-name"
                  error={errors.firstName?.message}
                  {...register("firstName")}
                />
                <InputField
                  label="Apellido"
                  required
                  autoComplete="family-name"
                  error={errors.lastName?.message}
                  {...register("lastName")}
                />
                <InputField
                  label="Compañia"
                  autoComplete="organization"
                  error={errors.company?.message}
                  {...register("company")}
                />
                <InputField
                  label="Dirección"
                  required
                  autoComplete="street-address"
                  error={errors.address?.message}
                  {...register("address")}
                />
                <InputField
                  label="Ciudad"
                  required
                  autoComplete="address-level2"
                  error={errors.city?.message}
                  {...register("city")}
                />
                <SelectField
                  label="País"
                  options={countryOptions}
                  placeholder="Seleccionar país"
                  required
                  error={errors.country?.message}
                  {...register("country")}
                />
                <InputField
                  label="Provincia/Estado"
                  required
                  autoComplete="address-level1"
                  error={errors.state?.message}
                  {...register("state")}
                />
                <InputField
                  label="Código Postal"
                  required
                  autoComplete="postal-code"
                  error={errors.postalCode?.message}
                  {...register("postalCode")}
                />
                <InputField
                  label="Teléfono"
                  required
                  autoComplete="tel"
                  error={errors.phone?.message}
                  {...register("phone")}
                />
              </div>
            </fieldset>
            <Button
              size="xl"
              className="w-full mt-6"
              disabled={!isValid || isSubmitting}
            >
              {isSubmitting ? "Procesando..." : "Confirmar Orden"}
            </Button>
            {errors.root && (
              <p className="mt-2 text-center text-sm leading-5 text-error">
                {errors.root.message}
              </p>
            )}
          </form>
        </div>
      </Container>
    </Section>
  );
}
