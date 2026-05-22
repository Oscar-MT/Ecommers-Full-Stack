import { query } from "@/db";

async function findOrCreateCart(userId?: number, cartId?: number) {
  if (cartId) {
    const result = await query("SELECT * FROM carts WHERE id = $1", [cartId]);

    if (result.rows[0]) {
      return result.rows[0];
    }
  }

  if (userId) {
    const result = await query("SELECT * FROM carts WHERE user_id = $1", [
      userId,
    ]);

    if (result.rows[0]) {
      return result.rows[0];
    }
  }

  const result = await query(
    "INSERT INTO carts (user_id) VALUES ($1) RETURNING *",
    [userId]
  );

  return result.rows[0];
}

async function findCart(userId?: number, cartId?: number) {
  if (cartId) {
    const result = await query("SELECT * FROM carts WHERE id = $1", [cartId]);

    if (result.rows[0]) {
      return result.rows[0];
    }
  }

  if (userId) {
    const result = await query("SELECT * FROM carts WHERE user_id = $1", [
      userId,
    ]);

    if (result.rows[0]) {
      return result.rows[0];
    }
  }

  return null;
}

async function getHydratedCart(cartId: number) {
  const cartResult = await query("SELECT * FROM carts WHERE id = $1", [cartId]);
  const cart = cartResult.rows[0];

  if (!cart) {
    return null;
  }

  const itemCart = await query(
    "SELECT * FROM cart_items JOIN products ON cart_items.product_id = products.id WHERE cart_id = $1",
    [cartId]
  );

  const items = itemCart.rows;
  let itemCount = 0;
  let grandTotal = 0;

  for (const item of items) {
    itemCount += item.quantity;
    grandTotal += item.quantity * item.price;
  }

  return {
    id: cart.id,
    items,
    totals: { itemCount, grandTotal },
    createdAt: cart.createdAt,
    updatedAt: cart.updatedAt,
  };
}

export async function getOrCreateCart({
  userId,
  cartId,
}: {
  userId?: number;
  cartId?: number;
}) {
  const cart = await findOrCreateCart(userId, cartId);

  if (!cart) {
    return null;
  }

  const hydratedCart = await getHydratedCart(cart.id);
  return hydratedCart;
}

export async function updateCartItem({
  userId,
  cartId,
  productId,
  quantity,
}: {
  userId?: number;
  cartId?: number;
  productId: number;
  quantity: number;
}) {
  const productResult = await query("SELECT * FROM products WHERE id = $1", [
    productId,
  ]);

  if (!productResult.rows[0]) {
    return null;
  }

  const cart = await findOrCreateCart(userId, cartId);

  await query(
    "INSERT INTO cart_items (cart_id, product_id, quantity) VALUES ($1, $2, $3) ON CONFLICT (cart_id, product_id) DO UPDATE SET quantity = $3, updated_at = NOW() RETURNING *",
    [cart.id, productId, quantity]
  );

  return await getHydratedCart(cart.id);
}

export async function removeCartItem({
  userId,
  cartId,
  productId,
}: {
  userId?: number;
  cartId?: number;
  productId: number;
}) {
  const cart = await findCart(userId, cartId);

  if (!cart) {
    return null;
  }

  await query("DELETE FROM cart_items WHERE cart_id = $1 AND product_id = $2", [
    cart.id,
    productId,
  ]);

  return await getHydratedCart(cart.id);
}

export async function clearCart({
  userId,
  cartId,
}: {
  userId?: number;
  cartId?: number;
}) {
  const cart = await findCart(userId, cartId);

  if (!cart) {
    return null;
  }

  await query("DELETE FROM cart_items WHERE cart_id = $1", [cart.id]);

  return await getHydratedCart(cart.id);
}
