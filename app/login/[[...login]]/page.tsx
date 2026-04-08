import { auth } from "@clerk/nextjs/server";
import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
import SignedInState from "@/app/components/SignedInState";

const navStyle: React.CSSProperties = { fontFamily: "system-ui, sans-serif", background: "#fff", color: "#1a1a1a", minHeight: "100vh" };
const linkStyle: React.CSSProperties = { fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" };

export default async function LoginPage() {
  const { userId } = await auth();

  return (
    <div style={navStyle}>
      <div style={{ background: "#1a1a1a", textAlign: "center", padding: "10px", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,.75)" }}>
        Free shipping on wholesale orders above $500 · Quotes within 24h
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 32px", borderBottom: "0.5px solid #ccc" }}>
        <div style={{ display: "flex", gap: 28 }}>
          <Link href="/" style={linkStyle}>Home</Link>
          <Link href="/products" style={linkStyle}>Products</Link>
          <Link href="/inquiry/new" style={linkStyle}>Wholesale</Link>
        </div>
        <Link href="/" style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 400, color: "#1a1a1a", letterSpacing: 1, textDecoration: "none" }}>Suzy Crystal Studio</Link>
        <div style={{ display: "flex", gap: 18 }}>
          <Link href="/cart" style={linkStyle}>Cart</Link>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "60px 32px" }}>
        {userId ? (
          <SignedInState redirectUrl="/login" />
        ) : (
          <>
            <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#999", marginBottom: 10 }}>Buyer account</p>
            <h1 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 400, color: "#1a1a1a", marginBottom: 32 }}>Sign in</h1>
            <SignIn />
          </>
        )}
      </div>
    </div>
  );
}
