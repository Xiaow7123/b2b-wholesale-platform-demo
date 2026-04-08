import Link from "next/link";
import { getCart, cartTotal } from "@/lib/cart";
import CartView from "./components/CartView";

export default async function CartPage() {
  const items = await getCart();
  const total = cartTotal(items);

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: "#fff", color: "#1a1a1a", minHeight: "100vh" }}>

      {/* Promo bar */}
      <div style={{ background: "#1a1a1a", textAlign: "center", padding: "10px", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,.75)" }}>
        Free shipping on wholesale orders above $500 · Custom quotes within 24h
      </div>

      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 32px", borderBottom: "0.5px solid #ccc" }}>
        <div style={{ display: "flex", gap: 28 }}>
          <Link href="/" style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" }}>Home</Link>
          <Link href="/products" style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" }}>Products</Link>
          <Link href="/inquiry/new" style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" }}>Wholesale</Link>
        </div>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 18, letterSpacing: 1 }}>Suzy Crystal Studio</div>
        <div style={{ display: "flex", gap: 18 }}>
          <Link href="/cart" style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#1a1a1a", textDecoration: "none", borderBottom: "0.5px solid #1a1a1a", paddingBottom: 1 }}>
            Cart {items.length > 0 && `(${items.length})`}
          </Link>
        </div>
      </div>

      {/* Page header */}
      <div style={{ padding: "32px 32px 24px", borderBottom: "0.5px solid #e0ddd8" }}>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 400 }}>Your cart</h1>
      </div>

      <CartView items={items} total={total} />
    </div>
  );
}
