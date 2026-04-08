import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getBuyerOrders, getBuyerQuotes } from "@/app/actions/buyer";

const STATUS_LABEL: Record<string, string> = {
  CONFIRMED: "Confirmed", CANCELLED: "Cancelled",
};
const PAYMENT_LABEL: Record<string, string> = {
  PENDING: "Awaiting payment", PAYMENT_CLAIMED: "Payment sent", PAID: "Paid",
};
const FULFILLMENT_LABEL: Record<string, string> = {
  UNFULFILLED: "Processing", SHIPPED: "Shipped", DELIVERED: "Delivered",
};
const QUOTE_LABEL: Record<string, string> = {
  SENT: "Awaiting review", ACCEPTED: "Accepted", REJECTED: "Declined", CANCELLED: "Cancelled",
};
const PAYMENT_COLOR: Record<string, string> = {
  PENDING: "#999", PAYMENT_CLAIMED: "#b8860b", PAID: "#2a7a4a",
};
const FULFILLMENT_COLOR: Record<string, string> = {
  UNFULFILLED: "#999", SHIPPED: "#1a6bb8", DELIVERED: "#2a7a4a",
};
const QUOTE_COLOR: Record<string, string> = {
  SENT: "#999", ACCEPTED: "#2a7a4a", REJECTED: "#c0392b", CANCELLED: "#ccc",
};

const linkStyle: React.CSSProperties = { fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" };
const badge = (label: string, color: string): React.CSSProperties => ({ fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase", color, border: `0.5px solid ${color}`, padding: "2px 7px", borderRadius: 2, whiteSpace: "nowrap" as const });

interface PageProps {
  searchParams: Promise<{ tab?: string }>;
}

export default async function BuyerDashboardPage({ searchParams }: PageProps) {
  const user = await currentUser();
  if (!user) redirect("/login");

  const email = (user.emailAddresses[0]?.emailAddress ?? "").toLowerCase();

  // Admin goes straight to admin panel
  const adminEmails = (process.env.ADMIN_EMAIL ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  if (adminEmails.includes(email)) redirect("/catalog");

  const { tab } = await searchParams;
  const activeTab = tab === "quotes" ? "quotes" : "orders";

  const [orders, quotes] = await Promise.all([
    getBuyerOrders(email),
    getBuyerQuotes(email),
  ]);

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
      <div style={{ padding: "32px 32px 0", borderBottom: "0.5px solid #e0ddd8" }}>
        <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#999", marginBottom: 8 }}>Buyer account</p>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 400, marginBottom: 24 }}>
          {user.firstName ? `Welcome back, ${user.firstName}` : "Your account"}
        </h1>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 0 }}>
          {[
            { key: "orders", label: `Orders (${orders.length})` },
            { key: "quotes", label: `Quotes (${quotes.length})` },
          ].map(({ key, label }) => (
            <Link
              key={key}
              href={`/buyer/dashboard?tab=${key}`}
              style={{ padding: "10px 20px", fontSize: 11, letterSpacing: 1, textTransform: "uppercase", textDecoration: "none", borderBottom: activeTab === key ? "1.5px solid #1a1a1a" : "1.5px solid transparent", color: activeTab === key ? "#1a1a1a" : "#999" }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      <div style={{ padding: "32px" }}>

        {/* Orders tab */}
        {activeTab === "orders" && (
          orders.length === 0 ? (
            <EmptyState
              title="No orders yet"
              body="Once you place an order, it will appear here."
              cta="Browse catalog"
              href="/products"
            />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#e0ddd8" }}>
              {orders.map((o) => {
                const buyerName = o.buyerName ?? o.quote?.inquiry.name ?? "";
                const ref = o.quote ? o.quote.quoteNumber ?? o.orderNumber : o.orderNumber;
                return (
                  <div key={o.id} style={{ background: "#fff", padding: "20px 24px", display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 16 }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a" }}>{ref}</span>
                        <span style={{ fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase", color: "#999", background: o.source === "CART" ? "#f3f0eb" : "#f0f4f8", padding: "2px 6px", borderRadius: 2 }}>
                          {o.source === "CART" ? "Cart" : "Quote"}
                        </span>
                      </div>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                        <span style={badge(PAYMENT_LABEL[o.paymentStatus] ?? o.paymentStatus, PAYMENT_COLOR[o.paymentStatus] ?? "#999")}>
                          {PAYMENT_LABEL[o.paymentStatus] ?? o.paymentStatus}
                        </span>
                        <span style={badge(FULFILLMENT_LABEL[o.fulfillmentStatus] ?? o.fulfillmentStatus, FULFILLMENT_COLOR[o.fulfillmentStatus] ?? "#999")}>
                          {FULFILLMENT_LABEL[o.fulfillmentStatus] ?? o.fulfillmentStatus}
                        </span>
                      </div>
                      <div style={{ fontSize: 12, color: "#999" }}>
                        {o.items.length} item{o.items.length !== 1 ? "s" : ""} · ${o.total.toFixed(2)} · {new Date(o.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                      </div>
                    </div>
                    <Link href={`/o/${o.token}`} style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#1a1a1a", textDecoration: "none", border: "0.5px solid #ccc", padding: "8px 16px", borderRadius: 2, whiteSpace: "nowrap" }}>
                      View order →
                    </Link>
                  </div>
                );
              })}
            </div>
          )
        )}

        {/* Quotes tab */}
        {activeTab === "quotes" && (
          quotes.length === 0 ? (
            <EmptyState
              title="No quotes yet"
              body="Submit a wholesale inquiry and your quotes will appear here."
              cta="Request a quote"
              href="/inquiry/new"
            />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#e0ddd8" }}>
              {quotes.map((q) => (
                <div key={q.id} style={{ background: "#fff", padding: "20px 24px", display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 16 }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a" }}>{q.quoteNumber}</span>
                    <span style={badge(QUOTE_LABEL[q.status] ?? q.status, QUOTE_COLOR[q.status] ?? "#999")}>
                      {QUOTE_LABEL[q.status] ?? q.status}
                    </span>
                    <div style={{ fontSize: 12, color: "#999" }}>
                      {q.items.length} item{q.items.length !== 1 ? "s" : ""} · ${q.total.toFixed(2)} · {new Date(q.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                    </div>
                  </div>
                  <Link href={`/q/${q.token}`} style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#1a1a1a", textDecoration: "none", border: "0.5px solid #ccc", padding: "8px 16px", borderRadius: 2, whiteSpace: "nowrap" }}>
                    View quote →
                  </Link>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}

function EmptyState({ title, body, cta, href }: { title: string; body: string; cta: string; href: string }) {
  return (
    <div style={{ textAlign: "center", padding: "64px 32px" }}>
      <div style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 400, color: "#1a1a1a", marginBottom: 10 }}>{title}</div>
      <p style={{ fontSize: 13, color: "#666", marginBottom: 24, lineHeight: 1.7 }}>{body}</p>
      <Link href={href} style={{ display: "inline-block", padding: "10px 24px", fontSize: 11, letterSpacing: 1.2, textTransform: "uppercase", background: "#1a1a1a", color: "#fff", textDecoration: "none", borderRadius: 2 }}>
        {cta}
      </Link>
    </div>
  );
}
