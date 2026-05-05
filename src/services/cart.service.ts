import { API_URL } from "@/constants/index";
import { Cart } from "@/models/cart.model";

type RequestContext = {
  cookies?: string;
};

/**
 * Fetches the authenticated user's current cart from the API.
 *
 * The request includes cookies so the backend can resolve the cart
 * associated with the current session.
 *
 * @returns A promise that resolves with the current cart state.
 * @throws {Error} If the API response is not successful.
 */
export async function getCart({ cookies }: RequestContext): Promise<Cart> {
  const response = await fetch(`${API_URL}/api/cart`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(cookies ? { Cookie: cookies } : {}),
    },
  });

  const { data, error } = await response.json();

  if (!response.ok) throw new Error(error || "Error al obtener el carrito");

  return data;
}

/**
 * Updates the quantity of a specific cart item.
 *
 * Sends the new quantity for the given product to the backend and
 * returns the updated cart payload.
 *
 * @param productId The product identifier to update in the cart.
 * @param quantity The new quantity to persist for the cart item.
 * @returns A promise that resolves with the updated cart.
 * @throws {Error} If the API response is not successful.
 */
export async function updateCartItem(
  productId: number,
  quantity: number,
  { cookies }: RequestContext
): Promise<Cart> {
  const response = await fetch(`${API_URL}/api/cart/items/${productId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(cookies ? { Cookie: cookies } : {}),
    },
    body: JSON.stringify({ quantity }),
  });

  const { data, error } = await response.json();

  if (!response.ok) throw new Error(error || "Error al actualizar el carrito");

  return data;
}

/**
 * Removes an item from the cart by product ID.
 *
 * @param productId The product identifier to remove from the cart.
 * @returns A promise that resolves with the updated cart after removal.
 * @throws {Error} If the API response is not successful.
 */
export async function removeCartItem(
  productId: number,
  { cookies }: RequestContext
): Promise<Cart> {
  const res = await fetch(`${API_URL}/api/cart/items/${productId}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      ...(cookies ? { Cookie: cookies } : {}),
    },
  });

  const { data, error } = await res.json();
  if (!res.ok) throw new Error(error || "Error al eliminar el item");

  return data;
}

/**
 * Clears all items from the current cart on the backend.
 *
 * @returns A promise that resolves when the cart has been cleared.
 * @throws {Error} If the API response is not successful.
 */
export async function clearCart({ cookies }: RequestContext): Promise<void> {
  const response = await fetch(`${API_URL}/api/cart/clear`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(cookies ? { Cookie: cookies } : {}),
    },
  });

  if (!response.ok) {
    const { error } = await response.json();

    throw new Error(error || "Error al vaciar el carrito");
  }
}
