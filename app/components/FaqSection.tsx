"use client";

import { useState } from "react";
import Link from "next/link";

const FAQS = [
  {
    q: "Do I need to be a business to order?",
    a: "No formal business registration is required. We work with boutiques, online sellers, and small businesses, but individuals are also welcome to place small wholesale orders.",
  },
  {
    q: "What is your minimum order quantity (MOQ)?",
    a: "We are small-order friendly. You can start with low quantities to test products before scaling up.",
  },
  {
    q: "How does pricing work?",
    a: "We offer transparent wholesale pricing on our site. For larger quantities, you can request a custom quote for better rates.",
  },
  {
    q: "How do I place an order?",
    a: "Simply submit an inquiry with the products and quantities you need. We'll send you a quote within 24 hours to review and confirm.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We currently accept PayPal for secure and convenient payments. Additional payment options may be added in the future.",
  },
  {
    q: "Where do you ship from and how long does it take?",
    a: "We ship from within the United States. Most orders are processed within a few days and delivered within 3–7 business days.",
  },
  {
    q: "Are your crystals natural and authentic?",
    a: "We focus on sourcing natural crystal materials and maintaining consistent quality. Each piece may vary slightly in color and texture due to its natural origin.",
  },
  {
    q: "Do you offer customization or bulk orders?",
    a: "Yes. For larger orders or specific requests (styles, packaging, combinations), feel free to contact us for custom solutions.",
  },
  {
    q: "What if there is an issue with my order?",
    a: "If your order arrives damaged or incorrect, contact us within a few days of delivery. We'll work with you to resolve the issue quickly.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div style={{ padding: "72px 32px", background: "#fdfcfb", borderTop: "0.5px solid #e0ddd8" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#999", marginBottom: 10 }}>FAQ</p>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 400, color: "#1a1a1a" }}>Frequently asked questions</h2>
        </div>

        {/* Accordion */}
        <div>
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{ borderTop: "0.5px solid #e0ddd8", ...(i === FAQS.length - 1 ? { borderBottom: "0.5px solid #e0ddd8" } : {}) }}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "22px 0", background: "transparent", border: "none", cursor: "pointer",
                    textAlign: "left", gap: 16,
                  }}
                >
                  <span style={{ fontSize: 15, fontWeight: 600, color: "#1a1a1a", lineHeight: 1.4 }}>{item.q}</span>
                  <span style={{
                    fontSize: 18, color: "#999", flexShrink: 0, lineHeight: 1,
                    transition: "transform 0.2s ease",
                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                    display: "inline-block",
                  }}>+</span>
                </button>
                {isOpen && (
                  <div style={{ paddingBottom: 22 }}>
                    <p style={{ fontSize: 13, color: "#666", lineHeight: 1.8, margin: 0 }}>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 40, textAlign: "center" }}>
          <Link
            href="/inquiry/new"
            style={{ fontSize: 13, color: "#1a1a1a", textDecoration: "none", borderBottom: "0.5px solid #1a1a1a", paddingBottom: 2 }}
          >
            Still have questions? Contact us →
          </Link>
        </div>
      </div>
    </div>
  );
}
