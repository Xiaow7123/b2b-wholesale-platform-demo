import Link from "next/link";
import InquiryForm from "./InquiryForm";
import { getProducts } from "@/app/actions/product";

const linkStyle: React.CSSProperties = { fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" };

export default async function InquiryNewPage() {
  const products = await getProducts();
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: "#fff", color: "#1a1a1a", minHeight: "100vh" }}>

      {/* Promo bar */}
      <div style={{ background: "#1a1a1a", textAlign: "center", padding: "10px", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,.75)" }}>
        Free shipping on wholesale orders above $500 · Custom quotes within 24h
      </div>

      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 32px", borderBottom: "0.5px solid #ccc" }}>
        <div style={{ display: "flex", gap: 28 }}>
          <Link href="/" style={linkStyle}>Home</Link>
          <Link href="/products" style={linkStyle}>Products</Link>
          <Link href="/inquiry/new" style={{ ...linkStyle, color: "#1a1a1a", borderBottom: "0.5px solid #1a1a1a", paddingBottom: 1 }}>Wholesale</Link>
          <Link href="/about" style={linkStyle}>About</Link>
        </div>
        <Link href="/" style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 400, color: "#1a1a1a", letterSpacing: 1, textDecoration: "none" }}>Suzy Crystal Studio</Link>
        <div style={{ display: "flex", gap: 18 }}>
          <Link href="/cart" style={linkStyle}>Cart</Link>
          <Link href="/login" style={linkStyle}>Account</Link>
        </div>
      </div>

      {/* Page header */}
      <div style={{ padding: "36px 32px 28px", borderBottom: "0.5px solid #e0ddd8" }}>
        <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#999", marginBottom: 12 }}>
          <Link href="/" style={{ color: "#999", textDecoration: "none" }}>Home</Link>
          {" / "}
          <span style={{ color: "#1a1a1a" }}>Request a quote</span>
        </div>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 400, color: "#1a1a1a", marginBottom: 6 }}>Request a quote</h1>
        <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7 }}>Tell us what you need — we&apos;ll send a custom wholesale quote within 24 hours.</p>
      </div>

      <InquiryForm products={products.map((p) => ({ id: p.id, name: p.name }))} />
    </div>
  );
}
