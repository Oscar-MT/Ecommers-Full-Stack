import { API_URL } from "@/constants";
import { User } from "@/models/user.model";

export async function updateUser(
  email: string,
  password: string
): Promise<User> {
  const response = await fetch(`${API_URL}/api/profile`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error("Error al obtener los datos del user");
  }

  const { data } = await response.json();

  return data as User;
}
