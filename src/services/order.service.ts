import { API_URL } from "@/constants/index";
import { Order, ShippingInfo } from "@/models/order.model";

export const orders: Order[] = [];

/**
 * Creates a new order for the authenticated user.
 *
 * Builds the shipping payload from the submitted checkout form data and
 * sends it to the backend so the order can be persisted.
 *
 * @param formData The checkout form data containing email and shipping fields.
 * @returns A promise that resolves with the newly created order.
 * @throws {Error} If the API response is not successful.
 */
export async function createOrder(formData: FormData): Promise<Order> {
  const shippingInfo: ShippingInfo = {
    firstName: String(formData.get("firstName") ?? ""),
    lastName: String(formData.get("lastName") ?? ""),
    company: String(formData.get("company") ?? ""),
    address: String(formData.get("address") ?? ""),
    city: String(formData.get("city") ?? ""),
    country: String(formData.get("country") ?? ""),
    state: String(formData.get("state") ?? ""),
    postalCode: String(formData.get("postalCode") ?? ""),
    phone: String(formData.get("phone") ?? ""),
  };

  const payload = {
    email: String(formData.get("email") ?? ""),
    shippingInfo,
  };

  const response = await fetch(`${API_URL}/api/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  const { data, error } = await response.json();

  if (!response.ok) throw new Error(error || "Error al crear la orden");

  return data;
}

/**
 * Fetches all orders that belong to the authenticated user.
 *
 * The request includes credentials so the backend can resolve the
 * current user session and return its associated orders.
 *
 * @returns A promise that resolves with the user's orders.
 * @throws {Error} If the API response is not successful.
 */
export async function getOrdersByUser(): Promise<Order[]> {
  const response = await fetch(`${API_URL}/api/orders`, {
    method: "GET",
    credentials: "include",
  });

  const { data, error } = await response.json();

  if (!response.ok) throw new Error(error || "Error al obtener las órdenes");

  return data;
}
