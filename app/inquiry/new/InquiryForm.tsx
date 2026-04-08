"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createInquiry } from "@/app/actions/inquiry";

type Item = { description: string; quantity: string; unit: string };
type ProductOption = { id: string; name: string };

const input: React.CSSProperties = { width: "100%", padding: "10px 12px", fontSize: 13, border: "0.5px solid #ccc", background: "#fff", color: "#1a1a1a", outline: "none", borderRadius: 2, fontFamily: "inherit" };
const label: React.CSSProperties = { fontSize: 11, letterSpacing: 0.8, textTransform: "uppercase", color: "#999", display: "flex", alignItems: "center", gap: 5, marginBottom: 6 };

interface Props {
  products: ProductOption[];
}

export default function InquiryForm({ products }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [mode, setMode] = useState<"FREE" | "LIST">("FREE");
  const [items, setItems] = useState<Item[]>([
    { description: "", quantity: "", unit: "" },
    { description: "", quantity: "", unit: "" },
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function addItem() {
    setItems((prev) => [...prev, { description: "", quantity: "", unit: "" }]);
  }

  function removeItem(i: number) {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((_, idx) => idx !== i));
  }

  function updateItem(i: number, field: keyof Item, value: string) {
    setItems((prev) => prev.map((item, idx) => idx === i ? { ...item, [field]: value } : item));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("messageMode", mode);
    if (mode === "LIST") {
      fd.set("items", JSON.stringify(
        items.filter((i) => i.description.trim()).map((i) => ({
          description: i.description,
          quantity: i.quantity ? Number(i.quantity) : undefined,
          unit: i.unit || undefined,
        }))
      ));
    }
    setSubmitError(null);
    startTransition(async () => {
      const result = await createInquiry(fd);
      if (!result.success) {
        setSubmitError(result.error ?? "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
      }
    });
  }

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: "64px 32px", maxWidth: 480, margin: "0 auto" }}>
        <div style={{ width: 40, height: 40, border: "0.5px solid #ccc", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 18 }}>✓</div>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 400, color: "#1a1a1a", marginBottom: 10 }}>Inquiry received</h2>
        <p style={{ fontSize: 13, color: "#666", lineHeight: 1.8, marginBottom: 28 }}>
          Thank you — we&apos;ll review your inquiry and send a custom quote to your email within 24 hours.
        </p>
        <button
          onClick={() => router.push("/")}
          style={{ padding: "10px 28px", background: "#1a1a1a", color: "#fff", fontSize: 11, letterSpacing: 1.2, textTransform: "uppercase", border: "none", cursor: "pointer", fontFamily: "inherit" }}
        >
          Back to homepage
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", alignItems: "start" }}>

      {/* Main form */}
      <form onSubmit={handleSubmit} style={{ padding: "36px 32px", borderRight: "0.5px solid #e0ddd8" }}>
        <p style={{ fontSize: 11, color: "#999", marginBottom: 20 }}>
          Fields marked <strong style={{ color: "#1a1a1a" }}>*</strong> are required.
        </p>

        {/* Contact details */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 11, letterSpacing: 1.8, textTransform: "uppercase", color: "#999", marginBottom: 18, paddingBottom: 10, borderBottom: "0.5px solid #e0ddd8" }}>Your details</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={label}><span style={{ color: "#1a1a1a" }}>*</span> Name</label>
              <input name="name" required placeholder="Jane Smith" style={input} />
            </div>
            <div>
              <label style={label}>Company <span style={{ fontSize: 10, color: "#ccc", letterSpacing: 0.5 }}>optional</span></label>
              <input name="company" placeholder="Acme Boutique" style={input} />
            </div>
            <div>
              <label style={label}><span style={{ color: "#1a1a1a" }}>*</span> Email</label>
              <input name="email" type="email" required placeholder="jane@acmeboutique.com" style={input} />
            </div>
            <div>
              <label style={label}>Phone <span style={{ fontSize: 10, color: "#ccc", letterSpacing: 0.5 }}>optional</span></label>
              <input name="phone" placeholder="+1 555 000 0000" style={input} />
            </div>
            <div>
              <label style={label}><span style={{ color: "#1a1a1a" }}>*</span> Country</label>
              <input name="country" required placeholder="United States" style={input} />
            </div>
            <div>
              <label style={label}><span style={{ color: "#1a1a1a" }}>*</span> State / Province</label>
              <input name="stateProvince" required placeholder="California" style={input} />
            </div>
          </div>
        </div>

        {/* What are you looking for */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 11, letterSpacing: 1.8, textTransform: "uppercase", color: "#999", marginBottom: 18, paddingBottom: 10, borderBottom: "0.5px solid #e0ddd8" }}>What are you looking for?</div>

          {/* Mode toggle */}
          <div style={{ display: "flex", marginBottom: 16, border: "0.5px solid #ccc", borderRadius: 2, overflow: "hidden", width: "fit-content" }}>
            {(["FREE", "LIST"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                style={{ padding: "7px 16px", fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: mode === m ? "#fff" : "#666", background: mode === m ? "#1a1a1a" : "#fff", border: "none", cursor: "pointer", fontFamily: "inherit" }}
              >
                {m === "FREE" ? "Describe freely" : "Add item by item"}
              </button>
            ))}
          </div>

          {mode === "FREE" ? (
            <div>
              <textarea
                name="freeText"
                required
                placeholder="e.g. Looking for rose quartz pendants (small, gold chain) around 50 pcs, and amethyst bracelets around 30 pcs. Open to suggestions on similar styles."
                style={{ ...input, height: 140, resize: "none", lineHeight: 1.6 }}
              />
              <p style={{ fontSize: 11, color: "#999", marginTop: 8 }}>Be as specific or vague as you like — we&apos;ll follow up if needed.</p>
            </div>
          ) : (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 72px 72px 28px", gap: 8, paddingBottom: 8, borderBottom: "0.5px solid #e0ddd8", marginBottom: 8 }}>
                {["Product / description", "Qty", "Unit", ""].map((h) => (
                  <span key={h} style={{ fontSize: 10, letterSpacing: 1.2, textTransform: "uppercase", color: "#999" }}>{h}</span>
                ))}
              </div>
              <datalist id="product-catalog">
              {products.map((p) => <option key={p.id} value={p.name} />)}
            </datalist>
            {items.map((item, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 72px 72px 28px", gap: 8, marginBottom: 8, alignItems: "center" }}>
                  <input list="product-catalog" value={item.description} onChange={(e) => updateItem(i, "description", e.target.value)} placeholder="Choose a product or describe freely" style={{ ...input, padding: "8px 10px" }} />
                  <input value={item.quantity} onChange={(e) => updateItem(i, "quantity", e.target.value)} placeholder="50" style={{ ...input, padding: "8px 10px", textAlign: "center" }} />
                  <input value={item.unit} onChange={(e) => updateItem(i, "unit", e.target.value)} placeholder="pcs" style={{ ...input, padding: "8px 10px", textAlign: "center" }} />
                  <button type="button" onClick={() => removeItem(i)} style={{ width: 26, height: 26, display: "flex", alignItems: "center", justifyContent: "center", border: "0.5px solid #e0ddd8", color: "#999", cursor: "pointer", borderRadius: 2, fontSize: 15, background: "transparent", flexShrink: 0 }}>−</button>
                </div>
              ))}
              <button type="button" onClick={addItem} style={{ width: "100%", padding: 9, border: "0.5px dashed #ccc", background: "transparent", fontSize: 11, letterSpacing: 0.8, textTransform: "uppercase", color: "#999", cursor: "pointer", borderRadius: 2, marginTop: 4, fontFamily: "inherit" }}>
                + Add another item
              </button>
            </div>
          )}
        </div>

        {/* Notes */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 11, letterSpacing: 1.8, textTransform: "uppercase", color: "#999", marginBottom: 18, paddingBottom: 10, borderBottom: "0.5px solid #e0ddd8" }}>
            Additional notes <span style={{ fontSize: 10, color: "#ccc", letterSpacing: 0.5, textTransform: "uppercase" }}>optional</span>
          </div>
          <textarea name="notes" placeholder="Packaging requirements, delivery deadline, budget range, or anything else we should know..." style={{ ...input, height: 80, resize: "none", lineHeight: 1.6 }} />
        </div>

        {submitError && (
          <p style={{ fontSize: 12, color: "#c0392b", background: "#fff5f5", border: "0.5px solid #f5c6c6", borderRadius: 2, padding: "10px 14px", marginBottom: 12 }}>
            {submitError}
          </p>
        )}
        <button type="submit" disabled={isPending} style={{ width: "100%", padding: 14, background: "#1a1a1a", color: "#fff", fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", border: "none", cursor: isPending ? "default" : "pointer", borderRadius: 2, fontFamily: "inherit", opacity: isPending ? 0.7 : 1 }}>
          {isPending ? "Submitting…" : "Submit inquiry"}
        </button>
        <p style={{ fontSize: 11, color: "#999", textAlign: "center", marginTop: 10, lineHeight: 1.7 }}>
          No account needed. We&apos;ll reply to your email within 24 hours.<br />
          Your details are only used to respond to your inquiry.
        </p>
      </form>

      {/* Sidebar */}
      <div style={{ padding: "32px 24px", background: "#faf9f7" }}>
        <div style={{ marginBottom: 28, paddingBottom: 28, borderBottom: "0.5px solid #e0ddd8" }}>
          <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#999", marginBottom: 14 }}>How it works</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              ["Submit this form", "— takes less than 2 minutes."],
              ["We send a quote", "to your email within 24 hours."],
              ["Accept & confirm", "your shipping address."],
              ["Pay & we ship", "— tracking sent to your inbox."],
            ].map(([strong, rest], i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ width: 20, height: 20, borderRadius: "50%", border: "0.5px solid #ccc", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#666", flexShrink: 0, marginTop: 2 }}>{i + 1}</span>
                <span style={{ fontSize: 13, color: "#666", lineHeight: 1.6 }}><strong style={{ color: "#1a1a1a", fontWeight: 500 }}>{strong}</strong> {rest}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 28, paddingBottom: 28, borderBottom: "0.5px solid #e0ddd8" }}>
          <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#999", marginBottom: 14 }}>Good to know</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {["No minimum on inquiry — MOQ applies per product", "Custom pricing available for large volumes", "Free shipping on orders above $500", "Worldwide shipping available"].map((t) => (
              <div key={t} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 12, color: "#666", lineHeight: 1.5 }}>
                <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#ccc", flexShrink: 0, marginTop: 5 }} />
                {t}
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: "#fff", border: "0.5px solid #e0ddd8", borderRadius: 4, padding: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a", marginBottom: 6 }}>Prefer to talk?</div>
          <div style={{ fontSize: 12, color: "#666", lineHeight: 1.7 }}>Email us directly at<br /><a href="mailto:suzyforbusiness@gmail.com" style={{ color: "#1a1a1a" }}>suzyforbusiness@gmail.com</a><br />and we&apos;ll get back to you shortly.</div>
        </div>
      </div>
    </div>
  );
}
