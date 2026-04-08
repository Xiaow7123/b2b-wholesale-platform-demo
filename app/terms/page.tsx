import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for wholesale purchases through Suzy Crystal Studio.",
};

const ink = "#1a1a1a";
const mid = "#555";
const pale = "#888";
const faint = "#e8e5e0";
const offWhite = "#faf9f7";
const accent = "#2e6b54";
const navLink: React.CSSProperties = { fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" };

export default function TermsPage() {
  return (
    <div style={{ fontFamily: inter.style.fontFamily + ", system-ui, sans-serif", background: "#fff", color: ink, minHeight: "100vh" }}>

      {/* Promo bar */}
      <div style={{ background: ink, textAlign: "center", padding: "10px", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,.7)" }}>
        Free shipping on wholesale orders above $500 · Custom quotes within 24h
      </div>

      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 32px", borderBottom: `0.5px solid ${faint}` }}>
        <div style={{ display: "flex", gap: 28 }}>
          <Link href="/" style={navLink}>Home</Link>
          <Link href="/products" style={navLink}>Products</Link>
          <Link href="/inquiry/new" style={navLink}>Wholesale</Link>
          <Link href="/about" style={navLink}>About</Link>
        </div>
        <Link href="/" style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 400, color: ink, letterSpacing: 1, textDecoration: "none" }}>
          Suzy Crystal Studio
        </Link>
        <div style={{ display: "flex", gap: 18 }}>
          <Link href="/cart" style={navLink}>Cart</Link>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "64px 32px 80px" }}>
        <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: accent, fontWeight: 600, marginBottom: 14 }}>Legal</div>
        <h1 style={{ fontSize: 36, fontWeight: 700, color: ink, letterSpacing: -0.5, marginBottom: 12 }}>Terms & Conditions</h1>
        <p style={{ fontSize: 12, color: pale, marginBottom: 48 }}>Last updated: April 2026</p>

        {[
          {
            title: "1. Wholesale Orders",
            body: `All purchases through this site are intended for business buyers (retailers, resellers, and gift businesses). By placing an order or submitting a quote inquiry, you confirm that you are purchasing for resale or business use, not personal consumption.`,
          },
          {
            title: "2. Pricing",
            body: `Product prices displayed on the catalog are retail-level wholesale prices and may change without notice. Custom pricing may be offered through the quote inquiry process. Prices on accepted quotes are fixed for the duration of that quote's validity period.`,
          },
          {
            title: "3. Minimum Order Quantities",
            body: `Each product variant has a minimum order quantity (MOQ) which is enforced at checkout. MOQ exists to ensure orders are economically viable for both parties. Quantities below the stated MOQ will be automatically adjusted to the minimum.`,
          },
          {
            title: "4. Payment",
            body: `Payment is currently accepted via PayPal (manual transfer). Orders are not fulfilled until payment has been verified. After submitting payment, click "I've sent payment" in your order page. Our team will verify receipt within one business day and confirm by email.`,
          },
          {
            title: "5. Fulfillment & Shipping",
            body: `Orders are fulfilled from the United States or China depending on product availability and your selected shipping preference. Estimated shipping times vary by destination. We will provide tracking information once your order ships. We are not responsible for delays caused by customs or carriers.`,
          },
          {
            title: "6. Returns & Refunds",
            body: `Due to the wholesale nature of our business, we do not accept returns on correctly fulfilled orders. If you receive items that are damaged, incorrect, or significantly not as described, please contact us at hello@suzycrystal.com within 7 days of receipt. We will review each case and work toward a fair resolution.`,
          },
          {
            title: "7. Order Cancellations",
            body: `Orders may be cancelled before payment is confirmed. Once payment has been verified and fulfillment has begun, cancellations are not accepted. To request a cancellation, email hello@suzycrystal.com as soon as possible.`,
          },
          {
            title: "8. Product Descriptions",
            body: `All crystal and mineral products are natural materials. Color, size, and pattern may vary between batches. Product images are representative and actual items may differ slightly. We apply consistent grading standards to every batch to maintain quality.`,
          },
          {
            title: "9. Limitation of Liability",
            body: `Our liability is limited to the value of the order in question. We are not liable for indirect, incidental, or consequential damages arising from use of this site or purchased products.`,
          },
          {
            title: "10. Contact",
            body: `For questions about these terms, please contact us at hello@suzycrystal.com.`,
          },
        ].map(({ title, body }) => (
          <div key={title} style={{ marginBottom: 36, paddingBottom: 36, borderBottom: `0.5px solid ${faint}` }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: ink, marginBottom: 10 }}>{title}</h2>
            <p style={{ fontSize: 14, color: mid, lineHeight: 1.85, margin: 0 }}>{body}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ borderTop: `0.5px solid ${faint}`, padding: "28px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", background: offWhite }}>
        <span style={{ fontFamily: "Georgia, serif", fontSize: 14, color: ink }}>Suzy Crystal Studio</span>
        <div style={{ display: "flex", gap: 24 }}>
          <Link href="/products" style={{ color: pale, textDecoration: "none", letterSpacing: 1, textTransform: "uppercase", fontSize: 11 }}>Products</Link>
          <Link href="/inquiry/new" style={{ color: pale, textDecoration: "none", letterSpacing: 1, textTransform: "uppercase", fontSize: 11 }}>Wholesale</Link>
          <Link href="/privacy" style={{ color: pale, textDecoration: "none", letterSpacing: 1, textTransform: "uppercase", fontSize: 11 }}>Privacy</Link>
          <Link href="/terms" style={{ color: ink, textDecoration: "none", letterSpacing: 1, textTransform: "uppercase", fontSize: 11 }}>Terms</Link>
        </div>
        <span style={{ fontSize: 11, color: pale }}>© {new Date().getFullYear()} Suzy Crystal Studio</span>
      </div>
    </div>
  );
}
