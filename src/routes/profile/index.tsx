import { useActionData, useNavigation } from "react-router";

export { action } from "./profile-action";

export default function Profile() {
  const actionData = useActionData<{
    success?: boolean;
    error?: string;
  }>();

  const navigation = useNavigation();

  const isSubmitting = navigation.state === "submitting";

  return (
    <div className="min-h-screen grid place-items-center">
      <form method="post" className="flex flex-col gap-4 w-80">
        <h1 className="text-2xl font-bold">Actualizar perfil</h1>

        <input
          type="email"
          name="email"
          placeholder="Nuevo email"
          className="border p-2 rounded"
        />

        <input
          type="password"
          name="password"
          placeholder="Nueva contraseña"
          className="border p-2 rounded"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-black text-white p-2 rounded disabled:opacity-50"
        >
          {isSubmitting ? "Actualizando..." : "Actualizar"}
        </button>

        {actionData?.success && (
          <p className="text-green-600">Perfil actualizado</p>
        )}
        {actionData?.error && (
          <p className="text-red-500">{actionData.error}</p>
        )}
      </form>
    </div>
  );
}
