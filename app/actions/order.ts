"use server";

/**
 * Order management — server actions
 *
 * Handles two order sources:
 *   - QUOTE: created after a buyer accepts a custom quote
 *   - CART:  created directly from the shopping cart at checkout
 *
 * Payment flow (manual PayPal):
 *   PENDING → PAYMENT_CLAIMED (buyer clicks "I've sent payment")
 *           → PAID           (admin confirms in PayPal dashboard)
 *
 * Fulfillment flow:
 *   UNFULFILLED → SHIPPED (admin adds tracking) → DELIVERED
 *
 * Full implementation excluded from this demo.
 * See prisma/schema.prisma for the complete Order and OrderItem models.
 */

export type OrderStatus = "CONFIRMED" | "CANCELLED";
export type PaymentStatus = "PENDING" | "PAYMENT_CLAIMED" | "PAID";
export type FulfillmentStatus = "UNFULFILLED" | "SHIPPED" | "DELIVERED";
export type OrderSource = "QUOTE" | "CART";

/** Creates an order from an accepted quote. Called after buyer claims payment on /pay/[token]. */
export async function createOrder(_quoteToken: string) {
  return { success: false as const, error: "Not implemented in demo" };
}

/** Public — fetches order by UUID token for /o/[token] status page. */
export async function getOrderByToken(_token: string) {
  return null;
}

/** Admin — returns all orders, optionally filtered by fulfillment status. */
export async function getOrders(_filter?: FulfillmentStatus) {
  return [];
}

/** Admin — fetches single order with items and linked quote. */
export async function getOrderById(_id: string) {
  return null;
}

/** Admin — marks payment as confirmed and notifies buyer by email. */
export async function markOrderPaid(_orderId: string) {
  return null;
}

/** Admin — updates fulfillment status to SHIPPED with tracking info and notifies buyer. */
export async function markOrderShipped(
  _orderId: string,
  _tracking: { carrier: string; number: string }
) {
  return null;
}

/** Creates a cart-sourced order at checkout. Validates variants, snapshots prices, clears cart. */
export async function createOrderFromCart(_params: {
  contact: { firstName: string; lastName: string; email: string; company?: string };
  shipping: { line1: string; line2?: string; city: string; state: string; zip: string; country: string };
  notes?: string;
}) {
  return { success: false as const, error: "Not implemented in demo" };
}

/** Called on the payment page when buyer clicks "I've sent payment" for a cart order. */
export async function claimCartOrderPayment(_orderToken: string) {
  return { success: false as const, error: "Not implemented in demo" };
}
