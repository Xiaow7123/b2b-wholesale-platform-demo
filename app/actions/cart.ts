"use server";

import { revalidatePath } from "next/cache";
import { getCart, setCart } from "@/lib/cart";

// ─── addToCart ────────────────────────────────────────────
// Adds or updates a variant in the cart cookie

export async function addToCart(params: {
  variantId: string;
  productId: string;
  productSlug: string;
  productName: string;
  variantTitle: string;
  price: number;
  moq: number;
  qty: number;
}) {
  const cart = await getCart();
  const existing = cart.findIndex((i) => i.variantId === params.variantId);

  if (existing >= 0) {
    cart[existing].qty = Math.max(params.moq, cart[existing].qty + params.qty);
  } else {
    cart.push({
      variantId: params.variantId,
      productId: params.productId,
      productSlug: params.productSlug,
      productName: params.productName,
      variantTitle: params.variantTitle,
      price: params.price,
      moq: params.moq,
      qty: Math.max(params.moq, params.qty),
    });
  }

  await setCart(cart);
  revalidatePath("/cart");
  return { success: true as const };
}

// ─── updateCartQty ────────────────────────────────────────

export async function updateCartQty(variantId: string, qty: number) {
  const cart = await getCart();
  const item = cart.find((i) => i.variantId === variantId);
  if (!item) return;

  item.qty = Math.max(item.moq, qty);
  await setCart(cart);
}

// ─── removeFromCart ───────────────────────────────────────

export async function removeFromCart(variantId: string) {
  const cart = await getCart();
  await setCart(cart.filter((i) => i.variantId !== variantId));
}
