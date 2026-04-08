import { cookies } from "next/headers";

const CART_COOKIE = "oe_cart";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

// ─── Types ────────────────────────────────────────────────

export type CartItem = {
  variantId: string;
  productId: string;
  productSlug: string;
  productName: string;
  variantTitle: string;
  price: number;
  moq: number;
  qty: number;
};

// ─── Server helpers (use inside Server Actions / Server Components) ───────────

export async function getCart(): Promise<CartItem[]> {
  const store = await cookies();
  const raw = store.get(CART_COOKIE)?.value;
  if (!raw) return [];
  try {
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export async function setCart(items: CartItem[]): Promise<void> {
  const store = await cookies();
  store.set(CART_COOKIE, JSON.stringify(items), {
    path: "/",
    maxAge: MAX_AGE,
    sameSite: "lax",
    httpOnly: false, // readable client-side for cart badge
  });
}

export async function clearCart(): Promise<void> {
  const store = await cookies();
  store.delete(CART_COOKIE);
}

// ─── Cart math ────────────────────────────────────────────

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.qty, 0);
}
