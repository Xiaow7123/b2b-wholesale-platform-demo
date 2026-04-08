import Link from "next/link";

const ink = "#1a1a1a";
const pale = "#888";
const faint = "#e8e5e0";
const offWhite = "#faf9f7";
const accent = "#2e6b54";
const navLink: React.CSSProperties = { fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" };

export default function NotFound() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: "#fff", color: ink, minHeight: "100vh", display: "flex", flexDirection: "column" }}>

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

      {/* Body */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 32px", textAlign: "center" }}>
        <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: accent, fontWeight: 600, marginBottom: 20 }}>404</div>
        <h1 style={{ fontSize: 36, fontWeight: 700, color: ink, letterSpacing: -0.5, marginBottom: 14 }}>Page not found</h1>
        <p style={{ fontSize: 14, color: pale, lineHeight: 1.8, maxWidth: 360, marginBottom: 40 }}>
          The page you're looking for doesn't exist or may have moved.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <Link href="/" style={{ padding: "12px 28px", background: ink, color: "#fff", fontSize: 12, fontWeight: 600, letterSpacing: 1.2, textTransform: "uppercase", textDecoration: "none", borderRadius: 2 }}>
            Go home
          </Link>
          <Link href="/products" style={{ padding: "12px 28px", background: "transparent", color: ink, fontSize: 12, fontWeight: 600, letterSpacing: 1.2, textTransform: "uppercase", textDecoration: "none", border: `1px solid ${ink}`, borderRadius: 2 }}>
            Browse catalog
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div style={{ borderTop: `0.5px solid ${faint}`, padding: "20px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", background: offWhite }}>
        <span style={{ fontFamily: "Georgia, serif", fontSize: 14, color: ink }}>Suzy Crystal Studio</span>
        <span style={{ fontSize: 11, color: pale }}>© {new Date().getFullYear()} Suzy Crystal Studio</span>
      </div>
    </div>
  );
}
