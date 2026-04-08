import { redirect } from "next/navigation";
import Link from "next/link";
import { getCart, cartTotal } from "@/lib/cart";
import CheckoutForm from "./components/CheckoutForm";

export default async function CheckoutPage() {
  const items = await getCart();
  if (items.length === 0) redirect("/cart");

  const total = cartTotal(items);

  const serializedItems = items.map((i) => ({
    ...i,
    subtotal: i.price * i.qty,
  }));

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: "#faf9f7", color: "#1a1a1a", minHeight: "100vh" }}>

      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "0.5px solid #ccc", background: "#fff" }}>
        <Link href="/cart" style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#999", textDecoration: "none" }}>← Back to cart</Link>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 18, letterSpacing: 1 }}>Suzy Crystal Studio</div>
        <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#999" }}>Secure checkout</div>
      </div>

      {/* Steps */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, padding: "16px 32px", background: "#fff", borderBottom: "0.5px solid #e0ddd8" }}>
        {[
          { label: "Cart", done: true },
          { label: "Checkout", active: true },
          { label: "Confirmation", done: false },
        ].map((step, i) => (
          <div key={step.label} style={{ display: "flex", alignItems: "center" }}>
            {i > 0 && <div style={{ width: 40, height: "0.5px", background: "#e0ddd8", margin: "0 12px" }} />}
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, letterSpacing: 1, textTransform: "uppercase" }}>
              <div style={{
                width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 10, border: "0.5px solid",
                ...(step.done
                  ? { background: "#1a1a1a", borderColor: "#1a1a1a", color: "#fff" }
                  : step.active
                  ? { borderColor: "#1a1a1a", color: "#1a1a1a" }
                  : { borderColor: "#ccc", color: "#999" }),
              }}>
                {step.done ? "✓" : i + 1}
              </div>
              <span style={{ color: step.active ? "#1a1a1a" : "#999" }}>{step.label}</span>
            </div>
          </div>
        ))}
      </div>

      <CheckoutForm items={serializedItems} total={total} />
    </div>
  );
}
