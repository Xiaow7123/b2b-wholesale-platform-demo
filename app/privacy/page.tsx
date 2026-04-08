import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Suzy Crystal Studio — how we collect, use, and protect your information.",
};

const ink = "#1a1a1a";
const mid = "#555";
const pale = "#888";
const faint = "#e8e5e0";
const offWhite = "#faf9f7";
const accent = "#2e6b54";
const navLink: React.CSSProperties = { fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" };

export default function PrivacyPage() {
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
        <h1 style={{ fontSize: 36, fontWeight: 700, color: ink, letterSpacing: -0.5, marginBottom: 12 }}>Privacy Policy</h1>
        <p style={{ fontSize: 12, color: pale, marginBottom: 48 }}>Last updated: April 2026</p>

        {[
          {
            title: "1. Information We Collect",
            body: `When you submit an inquiry, create an account, or place an order, we collect the following information: your name, email address, company name, phone number, shipping address, and country. We also collect the contents of your inquiry or order (product names, quantities, and any notes you provide).`,
          },
          {
            title: "2. How We Use Your Information",
            body: `We use the information you provide solely to process your inquiry, prepare quotes, fulfill orders, and communicate with you about your orders and shipments. We do not use your information for marketing without your consent.`,
          },
          {
            title: "3. Information Sharing",
            body: `We do not sell, rent, or share your personal information with third parties for their marketing purposes. We may share your shipping address with our logistics and fulfillment partners solely for the purpose of delivering your order.`,
          },
          {
            title: "4. Third-Party Services",
            body: `We use the following third-party services to operate this site: Clerk (authentication), Resend (transactional email), Cloudflare R2 (image storage), and Neon (database). Each service processes data in accordance with their own privacy policies. Payment is processed manually through PayPal — we do not store payment credentials.`,
          },
          {
            title: "5. Data Retention",
            body: `We retain your information for as long as necessary to fulfill your orders and maintain business records. You may request deletion of your account and associated data by contacting us at hello@suzycrystal.com.`,
          },
          {
            title: "6. Cookies",
            body: `We use a session cookie (oe_cart) to maintain your shopping cart while you browse. This cookie contains only cart item identifiers and does not track your behavior across other websites. Authentication cookies are managed by Clerk.`,
          },
          {
            title: "7. Your Rights",
            body: `You may request access to, correction of, or deletion of your personal data at any time. To exercise these rights, email us at hello@suzycrystal.com. We will respond within 30 days.`,
          },
          {
            title: "8. Contact",
            body: `If you have questions about this Privacy Policy, please contact us at hello@suzycrystal.com.`,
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
          <Link href="/privacy" style={{ color: ink, textDecoration: "none", letterSpacing: 1, textTransform: "uppercase", fontSize: 11 }}>Privacy</Link>
          <Link href="/terms" style={{ color: pale, textDecoration: "none", letterSpacing: 1, textTransform: "uppercase", fontSize: 11 }}>Terms</Link>
        </div>
        <span style={{ fontSize: 11, color: pale }}>© {new Date().getFullYear()} Suzy Crystal Studio</span>
      </div>
    </div>
  );
}
