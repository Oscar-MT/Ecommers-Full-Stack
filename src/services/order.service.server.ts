import { API_URL } from "@/constants/index";
import { getClient, makeQueryWithClient, query } from "@/db";
import { Order, ShippingInfo } from "@/models/order.model";

import { getOrCreateCart } from "./cart.service.server";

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

type CreateOrderInput = {
  userId: number | null;
  cartId: number;
  email: string;
  shippingInfo: ShippingInfo;
};

export async function createOrder({
  userId,
  cartId,
  email,
  shippingInfo,
}: CreateOrderInput): Promise<Order> {
  const cart = await getOrCreateCart({ cartId });

  if (cart?.items.length === 0) {
    throw new Error("cart is empty");
  }

  const items = cart?.items.map((item) => ({
    productId: item.productId,
    title: item.title,
    imgSrc: item.imageSrc,
    quantity: item.quantity,
    price: item.price,
    lineTotal: item.quantity * item.price,
  }));

  let emailFound = email;

  if (!userId && !email) {
    throw new Error("Either userId or email must be provided");
  }

  if (userId && !email) {
    const user = await query("SELECT * FROM users WHERE id = $1", [userId]);

    if (!user.rows[0]) throw new Error("User not found");

    emailFound = user.rows[0].email;
  }

  const orderTotal = items?.reduce((acc, item) => acc + item.lineTotal, 0);

  async function createOrderWithItems(
    orderData: CreateOrderInput,
    items
  ): Promise<Order> {
    const client = await getClient();

    const query = makeQueryWithClient(client);

    try {
      await query("BEGIN");

      const orderResult = await query<Order>(
        `INSERT INTO orders (user_id, email, shipping_info, status, total) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [
          orderData.userId ?? null,
          orderData.email,
          orderData.shippingInfo,
          "pending",
          orderTotal,
        ]
      );

      const order = orderResult.rows[0]!;

      for (const item of items) {
        await query(
          `INSERT INTO order_items (order_id, product_id, title, img_src, quantity, price, line_total) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [
            order.id,
            item.productId,
            item.title,
            item.imgSrc,
            item.quantity,
            item.price,
            item.lineTotal,
          ]
        );
      }

      await query("DELETE FROM cart_items WHERE cart_id = $1", [
        orderData.cartId,
      ]);
      await query("COMMIT");

      return order;
    } catch (error) {
      await query("ROLLBACK");

      throw error;
    } finally {
      client.release();
    }
  }

  const order = await createOrderWithItems(
    {
      userId,
      email: emailFound,
      shippingInfo,
      cartId,
    },
    items
  );

  return order;
}

export async function getOrderByUserId(userId: number): Promise<Order[]> {
  const result = await query<Order>(
    "SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC",
    [userId]
  );

  const orders = result.rows;

  if (orders.length === 0) {
    throw new Error("No se encontraron órdenes para este usuario");
  }

  return orders;
}

export async function getOrderById(orderId: number): Promise<Order | null> {
  const result = await query<Order>("SELECT * FROM orders WHERE id = $1", [
    orderId,
  ]);

  const [order] = result.rows || null;

  if (order.id === null) {
    throw new Error("Error al obtener las órdenes");
  }

  return order || null;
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
