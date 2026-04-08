import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getBuyerProfile } from "@/app/actions/buyer";
import SignOutBtn from "@/app/components/SignOutBtn";

const linkStyle: React.CSSProperties = { fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" };
const field = (label: string, value: string | null | undefined) =>
  value ? (
    <div key={label}>
      <div style={{ fontSize: 10, letterSpacing: 1.2, textTransform: "uppercase", color: "#999", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 14, color: "#1a1a1a" }}>{value}</div>
    </div>
  ) : null;

export default async function BuyerProfilePage() {
  const user = await currentUser();
  if (!user) redirect("/login");

  const email = user.emailAddresses[0]?.emailAddress ?? "";
  const dbUser = await getBuyerProfile(email);

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: "#fff", color: "#1a1a1a", minHeight: "100vh" }}>

      {/* Promo bar */}
      <div style={{ background: "#1a1a1a", textAlign: "center", padding: "10px", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,.75)" }}>
        Free shipping on wholesale orders above $500 · Quotes within 24h
      </div>

      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 32px", borderBottom: "0.5px solid #ccc" }}>
        <div style={{ display: "flex", gap: 28 }}>
          <Link href="/" style={linkStyle}>Home</Link>
          <Link href="/products" style={linkStyle}>Products</Link>
          <Link href="/inquiry/new" style={linkStyle}>Wholesale</Link>
        </div>
        <Link href="/" style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 400, color: "#1a1a1a", letterSpacing: 1, textDecoration: "none" }}>Suzy Crystal Studio</Link>
        <div style={{ display: "flex", gap: 18 }}>
          <Link href="/cart" style={linkStyle}>Cart</Link>
          <Link href="/buyer/profile" style={{ ...linkStyle, color: "#1a1a1a" }}>
            {user.firstName ?? email}
          </Link>
        </div>
      </div>

      {/* Page header */}
      <div style={{ padding: "32px 32px 28px", borderBottom: "0.5px solid #e0ddd8" }}>
        <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#999", marginBottom: 8 }}>Buyer account</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 400 }}>Profile</h1>
          <Link href="/buyer/dashboard" style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#666", textDecoration: "none" }}>
            ← Back to dashboard
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: 600, padding: "36px 32px", display: "flex", flexDirection: "column", gap: 32 }}>

        {/* Account info */}
        <div style={{ border: "0.5px solid #e0ddd8", borderRadius: 2 }}>
          <div style={{ padding: "14px 20px", borderBottom: "0.5px solid #e0ddd8", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#999" }}>Account</div>
          <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: 16 }}>
            {field("Email", email)}
            {field("Name", user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.firstName ?? null)}
            {field("Member since", new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long" }))}
          </div>
        </div>

        {/* Business info (from DB) */}
        {dbUser && (
          <div style={{ border: "0.5px solid #e0ddd8", borderRadius: 2 }}>
            <div style={{ padding: "14px 20px", borderBottom: "0.5px solid #e0ddd8", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#999" }}>Business details</div>
            <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: 16 }}>
              {field("Company", dbUser.company)}
              {field("Phone", dbUser.phone)}
              {field("Country", dbUser.country)}
              {field("State / Province", dbUser.stateProvince)}
              {!dbUser.company && !dbUser.phone && !dbUser.country && (
                <p style={{ fontSize: 13, color: "#999", lineHeight: 1.7 }}>
                  Business details are collected from your first inquiry. Submit a{" "}
                  <Link href="/inquiry/new" style={{ color: "#1a1a1a" }}>wholesale inquiry</Link> to get started.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, paddingTop: 8 }}>
          <Link href="/buyer/dashboard" style={{ padding: "10px 20px", fontSize: 11, letterSpacing: 1.2, textTransform: "uppercase", background: "#1a1a1a", color: "#fff", textDecoration: "none", borderRadius: 2 }}>
            View orders
          </Link>
          <SignOutBtn redirectUrl="/" />
        </div>
      </div>
    </div>
  );
}
