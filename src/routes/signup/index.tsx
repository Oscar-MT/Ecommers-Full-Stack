import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useActionData, useSubmit } from "react-router";
import * as z from "zod";

import { Button, Container, InputField, Section } from "@/components/ui";

import { clientAction as signupAction } from "./signup-action";

export { clientAction } from "./signup-action";

const signupFormSchema = z
  .object({
    email: z
      .string()
      .min(1, "El correo electrónico es requerido")
      .email("Correo electrónico inválido"),
    password: z
      .string()
      .min(1, "La contraseña es requerida")
      .min(6, "La contraseña debe tener al menos 6 caracteres"),
    confirmPassword: z.string().trim().nonempty("Campo obligatorio"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });

type SignupFormData = z.infer<typeof signupFormSchema>;

export default function Signup() {
  const submit = useSubmit();
  const actionData = useActionData<typeof signupAction>();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupFormSchema),
    mode: "onTouched",
  });

  async function onSubmit(data: SignupFormData) {
    submit(data, { method: "POST", action: "/signup" });
    reset({ email: "", password: "", confirmPassword: "" });
  }

  return (
    <Section>
      <Container className="mx-auto w-full max-w-sm">
        <h1 className="mb-10 text-center text-2xl leading-tight font-bold">
          Crea una cuenta
        </h1>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <InputField
            label="Correo electrónico"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />
          <InputField
            label="Contraseña"
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register("password")}
          />
          <InputField
            label="Confirmar contraseña"
            type="password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
          <Button
            size="lg"
            className="w-full"
            disabled={!isValid || isSubmitting}
          >
            {isSubmitting ? "Creando..." : "Crear cuenta"}
          </Button>
          {actionData?.error && (
            <p className="mt-2 text-center text-sm leading-5 text-error">
              {actionData.error}
            </p>
          )}
        </form>
        <div className="mt-10 flex justify-center gap-2 text-sm leading-6">
          <span className="text-muted-foreground">¿Ya tienes una cuenta?</span>
          <Link to="/login" className="text-accent-foreground hover:underline">
            Inicia sesión
          </Link>
        </div>
      </Container>
    </Section>
  );
}
