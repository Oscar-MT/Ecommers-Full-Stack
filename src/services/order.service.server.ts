import { Order as OrderRow } from "@prisma/client";

import { prisma } from "@/db/prisma.server";
import { CheckoutFormData, Order, ShippingInfo } from "@/models/order.model";

export async function createOrder(
  userId: number | null,
  email: string,
  checkoutData: CheckoutFormData,
  total: number
): Promise<Order> {
  try {
    const { email: _, ...shippingInfo } = checkoutData;

    const order = await prisma.order.create({
      data: {
        userId,
        email,
        shippingInfo,
        total,
      },
    });

    return mapOrderRowToOrder(order);
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
}

export async function getOrdersByUser(userId: number): Promise<Order[]> {
  try {
    const orders = await prisma.order.findMany({
      where: { userId },
    });

    return orders.map(mapOrderRowToOrder);
  } catch (error) {
    console.error("Error fetching orders by user:", error);
    throw error;
  }
}

function mapOrderRowToOrder(row: OrderRow): Order {
  return {
    id: row.id,
    userId: row.userId,
    email: row.email,
    details: row.shippingInfo as unknown as ShippingInfo,
    status: row.status as Order["status"],
    total: row.total,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}
