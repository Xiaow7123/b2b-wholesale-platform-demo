"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createOrderFromCart } from "@/app/actions/order";

type Item = {
  variantId: string;
  productName: string;
  variantTitle: string;
  price: number;
  qty: number;
  subtotal: number;
};

interface Props {
  items: Item[];
  total: number;
}

const COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "Japan", "Other"];

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "10px 12px", fontSize: 13,
  border: "0.5px solid #ccc", background: "#fff", color: "#1a1a1a",
  borderRadius: 2, fontFamily: "inherit", outline: "none",
};

const labelStyle: React.CSSProperties = {
  fontSize: 11, letterSpacing: 0.8, textTransform: "uppercase", color: "#999", marginBottom: 5, display: "block",
};

export default function CheckoutForm({ items, total }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const [contact, setContact] = useState({ firstName: "", lastName: "", email: "", company: "" });
  const [shipping, setShipping] = useState({ line1: "", line2: "", city: "", state: "", zip: "", country: "United States" });
  const [notes, setNotes] = useState("");

  const freeShipping = total >= 500;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    startTransition(async () => {
      const result = await createOrderFromCart({
        contact: {
          firstName: contact.firstName,
          lastName: contact.lastName,
          email: contact.email,
          company: contact.company || undefined,
        },
        shipping: {
          line1: shipping.line1,
          line2: shipping.line2 || undefined,
          city: shipping.city,
          state: shipping.state,
          zip: shipping.zip,
          country: shipping.country,
        },
        notes: notes || undefined,
      });

      if (!result.success) {
        setError(result.error);
        return;
      }

      router.push(`/pay/order/${result.token}`);
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", minHeight: "calc(100vh - 120px)", gap: 0 }}>

        {/* Left — form */}
        <div style={{ padding: "36px 40px", background: "#fff", borderRight: "0.5px solid #e0ddd8" }}>

          {/* Contact */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ fontSize: 11, letterSpacing: 1.8, textTransform: "uppercase", color: "#999", marginBottom: 18, paddingBottom: 10, borderBottom: "0.5px solid #e0ddd8" }}>Contact</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              <div>
                <label style={labelStyle}>First name <span style={{ color: "#1a1a1a" }}>*</span></label>
                <input style={inputStyle} value={contact.firstName} onChange={(e) => setContact((c) => ({ ...c, firstName: e.target.value }))} required />
              </div>
              <div>
                <label style={labelStyle}>Last name <span style={{ color: "#1a1a1a" }}>*</span></label>
                <input style={inputStyle} value={contact.lastName} onChange={(e) => setContact((c) => ({ ...c, lastName: e.target.value }))} required />
              </div>
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={labelStyle}>Email <span style={{ color: "#1a1a1a" }}>*</span></label>
              <input style={inputStyle} type="email" value={contact.email} onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))} required />
            </div>
            <div>
              <label style={labelStyle}>Company <span style={{ fontSize: 10, color: "#ccc" }}>optional</span></label>
              <input style={inputStyle} value={contact.company} onChange={(e) => setContact((c) => ({ ...c, company: e.target.value }))} />
            </div>
          </div>

          {/* Shipping */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ fontSize: 11, letterSpacing: 1.8, textTransform: "uppercase", color: "#999", marginBottom: 18, paddingBottom: 10, borderBottom: "0.5px solid #e0ddd8" }}>Shipping address</div>
            <div style={{ marginBottom: 14 }}>
              <label style={labelStyle}>Address line 1 <span style={{ color: "#1a1a1a" }}>*</span></label>
              <input style={inputStyle} value={shipping.line1} onChange={(e) => setShipping((s) => ({ ...s, line1: e.target.value }))} required />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={labelStyle}>Address line 2 <span style={{ fontSize: 10, color: "#ccc" }}>optional</span></label>
              <input style={inputStyle} value={shipping.line2} onChange={(e) => setShipping((s) => ({ ...s, line2: e.target.value }))} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              <div>
                <label style={labelStyle}>City <span style={{ color: "#1a1a1a" }}>*</span></label>
                <input style={inputStyle} value={shipping.city} onChange={(e) => setShipping((s) => ({ ...s, city: e.target.value }))} required />
              </div>
              <div>
                <label style={labelStyle}>State / Province <span style={{ color: "#1a1a1a" }}>*</span></label>
                <input style={inputStyle} value={shipping.state} onChange={(e) => setShipping((s) => ({ ...s, state: e.target.value }))} required />
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              <div>
                <label style={labelStyle}>ZIP / Postal code <span style={{ color: "#1a1a1a" }}>*</span></label>
                <input style={inputStyle} value={shipping.zip} onChange={(e) => setShipping((s) => ({ ...s, zip: e.target.value }))} required />
              </div>
              <div>
                <label style={labelStyle}>Country <span style={{ color: "#1a1a1a" }}>*</span></label>
                <select style={{ ...inputStyle, appearance: "none" }} value={shipping.country} onChange={(e) => setShipping((s) => ({ ...s, country: e.target.value }))}>
                  {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ fontSize: 11, letterSpacing: 1.8, textTransform: "uppercase", color: "#999", marginBottom: 18, paddingBottom: 10, borderBottom: "0.5px solid #e0ddd8" }}>Order notes <span style={{ fontSize: 10, color: "#ccc", textTransform: "none", letterSpacing: 0 }}>optional</span></div>
            <textarea
              style={{ ...inputStyle, height: 72, resize: "none" }}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Packaging instructions, special requests…"
            />
          </div>

          {/* Payment */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ fontSize: 11, letterSpacing: 1.8, textTransform: "uppercase", color: "#999", marginBottom: 18, paddingBottom: 10, borderBottom: "0.5px solid #e0ddd8" }}>Payment</div>
            <div style={{ border: "0.5px solid #1a1a1a", borderRadius: 2, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 16, height: 16, borderRadius: "50%", border: "0.5px solid #1a1a1a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#1a1a1a" }} />
              </div>
              <span style={{ fontSize: 13, color: "#1a1a1a" }}>PayPal</span>
              <span style={{ fontSize: 11, color: "#999", marginLeft: "auto" }}>Manual transfer</span>
            </div>
            <p style={{ fontSize: 11, color: "#999", marginTop: 10, lineHeight: 1.7 }}>
              After placing your order, you&apos;ll receive PayPal payment instructions. Your order is confirmed once payment is verified by our team.
            </p>
          </div>

          {error && (
            <div style={{ fontSize: 13, color: "#c0392b", marginBottom: 16, padding: "10px 14px", background: "#fdf0f0", border: "0.5px solid #e8b0b0", borderRadius: 2 }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            style={{ width: "100%", padding: 14, fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", background: "#1a1a1a", color: "#fff", border: "none", borderRadius: 2, cursor: isPending ? "default" : "pointer", fontFamily: "inherit", opacity: isPending ? 0.7 : 1 }}
          >
            {isPending ? "Placing order…" : `Place order · $${total.toFixed(2)}`}
          </button>
          <p style={{ fontSize: 11, color: "#999", textAlign: "center", marginTop: 10, lineHeight: 1.7 }}>
            By placing your order you agree to our terms of service.
          </p>
        </div>

        {/* Right — summary */}
        <div style={{ padding: "28px", background: "#faf9f7" }}>
          <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#999", marginBottom: 18 }}>Order summary</div>

          {/* Items */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 20, paddingBottom: 20, borderBottom: "0.5px solid #e0ddd8" }}>
            {items.map((item) => (
              <div key={item.variantId} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ width: 52, height: 52, background: "#f3f0eb", border: "0.5px solid #e0ddd8", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  <span style={{ position: "absolute", top: -6, right: -6, background: "#999", color: "#fff", fontSize: 9, width: 16, height: 16, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{item.qty}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: "#1a1a1a", marginBottom: 2 }}>{item.productName}</div>
                  <div style={{ fontSize: 11, color: "#999" }}>{item.variantTitle}</div>
                </div>
                <div style={{ fontSize: 13, color: "#1a1a1a", whiteSpace: "nowrap" }}>${item.subtotal.toFixed(2)}</div>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
              <span style={{ color: "#666" }}>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
              <span style={{ color: "#666" }}>Shipping</span>
              <span style={{ color: freeShipping ? "#2a7a4a" : "#666" }}>{freeShipping ? "Free" : "TBD"}</span>
            </div>
          </div>

          <div style={{ borderTop: "0.5px solid #e0ddd8", paddingTop: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 500 }}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            {freeShipping && (
              <div style={{ display: "inline-block", marginTop: 8, padding: "3px 8px", background: "#eef7f1", border: "0.5px solid #a8d8b8", borderRadius: 2, fontSize: 11, color: "#2a7a4a" }}>
                Free shipping applied
              </div>
            )}
          </div>
        </div>

      </div>
    </form>
  );
}
