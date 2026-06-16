import { prisma } from "@/db/prisma.server";
import { Cart } from "@/models/cart.model";

import type {
  Cart as PrismaCart,
  CartItem as PrismaCartItem,
  Product as PrismaProduct,
} from "@prisma/client";

async function findOrCreateCart(userId?: number, cartId?: number) {
  if (cartId) {
    const cart = await prisma.cart.findUnique({
      where: { id: cartId },
    });

    if (cart) return cart;
  }

  if (userId) {
    const cart = await prisma.cart.findFirst({
      where: { userId: userId },
    });

    if (cart) return cart;
  }
  // si ninguno se encuentra crear el carrito
  const newCart = await prisma.cart.create({
    data: {
      userId: userId || null,
    },
  });

  return newCart;
}

async function findCart(userId?: number, cartId?: number) {
  if (cartId) {
    const cart = await prisma.cart.findUnique({
      where: { id: cartId },
    });

    if (cart) return cart;
  }

  if (userId) {
    const cart = await prisma.cart.findFirst({
      where: { userId: userId },
    });

    if (cart) return cart;
  }

  return null;
}

async function findCartWithItems(cartId: number) {
  return prisma.cart.findUnique({
    where: { id: cartId },
    include: {
      items: {
        include: {
          product: true,
        },
        orderBy: { id: "asc" },
      },
    },
  });
}

type CartWithItems = PrismaCart & {
  items: Array<PrismaCartItem & { product: PrismaProduct }>;
};

function mapHydratedCart(cart: CartWithItems): Cart {
  const items = cart.items.map((item) => {
    const lineTotal = item.quantity * item.product.price;

    return {
      productId: item.productId,
      title: item.product.title,
      imgSrc: item.product.imgSrc,
      quantity: item.quantity,
      price: item.product.price,
      lineTotal,
    };
  });

  const totals = items.reduce(
    (acc, item) => {
      acc.itemCount += item.quantity;
      acc.grandTotal += item.lineTotal;
      return acc;
    },
    { itemCount: 0, grandTotal: 0 }
  );

  return {
    id: cart.id,
    items,
    totals,
    createdAt: cart.createdAt,
    updatedAt: cart.updatedAt,
  };
}

async function getHydratedCart(cartId: number) {
  const cart = await findCartWithItems(cartId);

  return cart ? mapHydratedCart(cart) : null;
}

export async function getOrCreateCart({
  userId,
  cartId,
}: {
  userId?: number;
  cartId?: number;
}) {
  try {
    const cart = await findOrCreateCart(userId, cartId);

    if (!cart) {
      return null;
    }

    const hydratedCart = await getHydratedCart(cart.id);

    console.log("[cart.service] Cart loaded with Prisma", {
      cartId: cart.id,
      userId,
      itemCount: hydratedCart?.totals.itemCount ?? 0,
    });

    return hydratedCart;
  } catch (error) {
    console.error("[cart.service] Error loading or creating cart", {
      userId,
      cartId,
      error,
    });
    throw new Error("Error al obtener el carrito");
  }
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
  try {
    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: { id: true },
    });

    if (!product) {
      console.log("[cart.service] Product not found for cart update", {
        productId,
      });

      return null;
    }

    const cart = await findOrCreateCart(userId, cartId);

    await prisma.cartItem.upsert({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId,
        },
      },
      create: {
        cartId: cart.id,
        productId,
        quantity,
      },
      update: {
        quantity,
        updatedAt: new Date(),
      },
    });

    const hydratedCart = await getHydratedCart(cart.id);

    console.log("[cart.service] Cart item updated with Prisma", {
      cartId: cart.id,
      productId,
      quantity,
    });

    return hydratedCart;
  } catch (error) {
    console.error("[cart.service] Error updating cart item", {
      userId,
      cartId,
      productId,
      quantity,
      error,
    });
    throw new Error("Error al actualizar el carrito");
  }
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
  try {
    const cart = await findCart(userId, cartId);

    if (!cart) {
      return null;
    }

    await prisma.cartItem.deleteMany({
      where: {
        cartId: cart.id,
        productId,
      },
    });

    const hydratedCart = await getHydratedCart(cart.id);

    console.log("[cart.service] Cart item removed with Prisma", {
      cartId: cart.id,
      productId,
    });

    return hydratedCart;
  } catch (error) {
    console.error("[cart.service] Error removing cart item", {
      userId,
      cartId,
      productId,
      error,
    });
    throw new Error("Error al eliminar el item del carrito");
  }
}

export async function clearCart({
  userId,
  cartId,
}: {
  userId?: number;
  cartId?: number;
}) {
  try {
    const cart = await findCart(userId, cartId);

    if (!cart) {
      return null;
    }

    await prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    const hydratedCart = await getHydratedCart(cart.id);

    console.log("[cart.service] Cart cleared with Prisma", {
      cartId: cart.id,
    });

    return hydratedCart;
  } catch (error) {
    console.error("[cart.service] Error clearing cart", {
      userId,
      cartId,
      error,
    });
    throw new Error("Error al vaciar el carrito");
  }
}
