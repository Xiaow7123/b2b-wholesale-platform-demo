"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { updateCartQty, removeFromCart } from "@/app/actions/cart";
import type { CartItem } from "@/lib/cart";

interface Props {
  items: CartItem[];
  total: number;
}

const FREE_SHIPPING_THRESHOLD = 500;

export default function CartView({ items: initialItems }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [items, setItems] = useState(initialItems);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const freeShipping = total >= FREE_SHIPPING_THRESHOLD;

  function handleQtyChange(variantId: string, qty: number) {
    const item = items.find((i) => i.variantId === variantId);
    if (!item) return;
    const newQty = Math.max(item.moq, qty);
    setItems((prev) => prev.map((i) => i.variantId === variantId ? { ...i, qty: newQty } : i));
    startTransition(async () => {
      await updateCartQty(variantId, newQty);
    });
  }

  function handleRemove(variantId: string) {
    setItems((prev) => prev.filter((i) => i.variantId !== variantId));
    startTransition(async () => {
      await removeFromCart(variantId);
      router.refresh();
    });
  }

  if (items.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "80px 32px" }}>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 400, marginBottom: 12 }}>Your cart is empty</div>
        <p style={{ fontSize: 13, color: "#666", marginBottom: 24 }}>Browse our product catalog to find wholesale crystals and gemstones.</p>
        <Link href="/products" style={{ display: "inline-block", padding: "10px 24px", fontSize: 11, letterSpacing: 1.2, textTransform: "uppercase", background: "#1a1a1a", color: "#fff", textDecoration: "none", borderRadius: 2 }}>
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", minHeight: "calc(100vh - 160px)" }}>

      {/* Items */}
      <div style={{ padding: "28px 32px", borderRight: "0.5px solid #e0ddd8" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["Product", "Qty", "Unit price", "Subtotal", ""].map((h, i) => (
                <th key={i} style={{ fontSize: 10, letterSpacing: 1.2, textTransform: "uppercase", color: "#999", padding: "0 0 12px", textAlign: i === 0 ? "left" : "right", fontWeight: 400, borderBottom: "0.5px solid #e0ddd8" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.variantId} style={{ borderBottom: "0.5px solid #f0ede8" }}>
                <td style={{ padding: "18px 0" }}>
                  <Link href={`/products/${item.productSlug}`} style={{ textDecoration: "none", color: "inherit" }}>
                    <div style={{ fontSize: 14, color: "#1a1a1a", marginBottom: 2 }}>{item.productName}</div>
                    <div style={{ fontSize: 12, color: "#999" }}>{item.variantTitle}</div>
                    <div style={{ fontSize: 11, color: "#ccc", marginTop: 2 }}>MOQ {item.moq}</div>
                  </Link>
                </td>
                <td style={{ padding: "18px 0 18px 16px", textAlign: "right" }}>
                  <div style={{ display: "inline-flex", alignItems: "center", border: "0.5px solid #ccc", borderRadius: 2 }}>
                    <button
                      type="button"
                      onClick={() => handleQtyChange(item.variantId, item.qty - 1)}
                      disabled={isPending || item.qty <= item.moq}
                      style={{ width: 30, height: 32, fontSize: 14, background: "transparent", border: "none", cursor: item.qty <= item.moq ? "default" : "pointer", color: "#666", opacity: item.qty <= item.moq ? 0.3 : 1 }}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min={item.moq}
                      value={item.qty}
                      onChange={(e) => {
                        const v = parseInt(e.target.value);
                        if (!isNaN(v)) handleQtyChange(item.variantId, v);
                      }}
                      onBlur={(e) => {
                        const v = parseInt(e.target.value);
                        handleQtyChange(item.variantId, isNaN(v) ? item.moq : v);
                      }}
                      style={{ width: 48, height: 32, textAlign: "center", fontSize: 13, border: "none", borderLeft: "0.5px solid #e0ddd8", borderRight: "0.5px solid #e0ddd8", color: "#1a1a1a", fontFamily: "inherit" }}
                    />
                    <button
                      type="button"
                      onClick={() => handleQtyChange(item.variantId, item.qty + 1)}
                      disabled={isPending}
                      style={{ width: 30, height: 32, fontSize: 14, background: "transparent", border: "none", cursor: "pointer", color: "#666" }}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td style={{ padding: "18px 0 18px 16px", textAlign: "right", fontSize: 13, color: "#666" }}>
                  ${item.price.toFixed(2)}
                </td>
                <td style={{ padding: "18px 0 18px 16px", textAlign: "right", fontSize: 13, color: "#1a1a1a", fontWeight: 500 }}>
                  ${(item.price * item.qty).toFixed(2)}
                </td>
                <td style={{ padding: "18px 0 18px 16px", textAlign: "right" }}>
                  <button
                    type="button"
                    onClick={() => handleRemove(item.variantId)}
                    disabled={isPending}
                    style={{ fontSize: 11, color: "#999", background: "transparent", border: "none", cursor: "pointer", fontFamily: "inherit", letterSpacing: 0.5 }}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary sidebar */}
      <div style={{ padding: "28px 24px", background: "#faf9f7", position: "sticky", top: 0, alignSelf: "start" }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a", marginBottom: 20, paddingBottom: 12, borderBottom: "0.5px solid #e0ddd8" }}>Order summary</div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span style={{ color: "#666" }}>Subtotal</span>
            <span style={{ color: "#1a1a1a" }}>${total.toFixed(2)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span style={{ color: "#666" }}>Shipping</span>
            <span style={{ color: freeShipping ? "#2a7a4a" : "#666" }}>
              {freeShipping ? "Free" : "Calculated at checkout"}
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span style={{ color: "#666" }}>Tax</span>
            <span style={{ color: "#999" }}>—</span>
          </div>
        </div>

        {!freeShipping && (
          <div style={{ fontSize: 11, color: "#999", marginBottom: 16, padding: "8px 10px", background: "#f3f0eb", borderRadius: 2 }}>
            Add ${(FREE_SHIPPING_THRESHOLD - total).toFixed(2)} more for free shipping
          </div>
        )}

        <div style={{ borderTop: "0.5px solid #e0ddd8", paddingTop: 14, marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 500 }}>
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <Link
          href="/checkout"
          style={{ display: "block", width: "100%", padding: "12px", fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", background: "#1a1a1a", color: "#fff", textDecoration: "none", textAlign: "center", borderRadius: 2, fontFamily: "inherit" }}
        >
          Proceed to checkout
        </Link>

        <Link
          href="/inquiry/new"
          style={{ display: "block", width: "100%", padding: "11px", fontSize: 12, letterSpacing: 1.2, textTransform: "uppercase", background: "transparent", color: "#1a1a1a", textDecoration: "none", textAlign: "center", border: "0.5px solid #ccc", borderRadius: 2, marginTop: 10, fontFamily: "inherit" }}
        >
          Request a custom quote instead
        </Link>
      </div>
    </div>
  );
}
