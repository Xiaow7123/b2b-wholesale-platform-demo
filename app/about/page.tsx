import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";

export const metadata: Metadata = {
  title: "About",
  description: "Suzy Crystal Studio is a US-based wholesale crystal jewelry supplier. Stable supply, transparent communication, low MOQ, and dual fulfillment from US or China.",
};

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

// Design tokens
const accent = "#2e6b54";       // deep forest green — used only for key signals
const ink = "#1a1a1a";
const mid = "#555";
const pale = "#888";
const faint = "#e8e5e0";
const offWhite = "#faf9f7";

const navLink: React.CSSProperties = { fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" };

const sectionLabel: React.CSSProperties = {
  fontSize: 11, letterSpacing: 2, textTransform: "uppercase",
  color: accent, fontWeight: 600, marginBottom: 14,
};

const h1Style: React.CSSProperties = {
  fontSize: 48, fontWeight: 700, color: ink, lineHeight: 1.1,
  letterSpacing: -1, marginBottom: 24,
};

const h2Style: React.CSSProperties = {
  fontSize: 26, fontWeight: 600, color: ink, lineHeight: 1.3, marginBottom: 28,
};

const bodyText: React.CSSProperties = { fontSize: 14, color: mid, lineHeight: 1.85 };

const accentCheck = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: 1 }}>
    <path d="M2.5 7l3 3 6-6" stroke={accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const grayDot = (
  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#ccc", flexShrink: 0, display: "inline-block", marginTop: 7 }} />
);

const trustCards = [
  { label: "Stable supply", body: "Consistent availability through established sourcing channels — no surprise stockouts." },
  { label: "Dual fulfillment", body: "Ship from the US or China. Choose what fits your lead time and budget." },
  { label: "Consistent quality", body: "Clear grading standards applied every batch so reorders match your first order." },
  { label: "24h response", body: "Inquiries and quote requests answered within one business day." },
  { label: "Low MOQ", body: "Minimum orders sized for growing businesses — test new styles without overcommitting." },
  { label: "US-based support", body: "English-speaking team available for questions, changes, and follow-ups." },
];

const problems = [
  "Inconsistent quality between batches",
  "Slow replies and unclear communication",
  "Long shipping times with no visibility",
  "MOQ requirements too high for small buyers",
];

const solutions = [
  { title: "Stable, graded supply", body: "Every batch follows clear quality criteria — you can restock with confidence." },
  { title: "Transparent communication", body: "You hear from us at every step: order confirmation, dispatch, and delivery." },
  { title: "Flexible fulfillment", body: "US and China shipping options to match your inventory cycle and lead time needs." },
  { title: "Low MOQ options", body: "Start small. Scale when ready. No pressure to over-order on a first trial." },
];

const offers = [
  ["Direct sourcing", "Stable, consistent supply through vetted partners in Asia"],
  ["Quality control", "Reliable grading standards and batch-level consistency"],
  ["Competitive pricing", "Wholesale rates that leave room for healthy retail margins"],
  ["Dual fulfillment", "Ship from US or China — flexible to your logistics needs"],
  ["US-based support", "Responsive team for smooth coordination and fast answers"],
  ["Fast quotes", "Custom wholesale quotes delivered within 24 hours of inquiry"],
  ["Low MOQ", "Options designed to fit businesses at every stage of growth"],
  ["Natural stones only", "No synthetic or dyed materials — what you see is what ships"],
];

const buyerTypes = [
  "Crystal & mineral shops",
  "Gift stores & boutiques",
  "Jewelry designers & makers",
  "Online retailers & resellers",
];

export default function AboutPage() {
  return (
    <div style={{ fontFamily: inter.style.fontFamily + ", system-ui, sans-serif", background: "#fff", color: ink, minHeight: "100vh" }}>

      {/* Promo bar */}
      <div style={{ background: ink, textAlign: "center", padding: "10px", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,.7)" }}>
        Free shipping on wholesale orders above $500 · Custom quotes within 24h
      </div>

      {/* Nav */}
      <div className="r-nav" style={{ borderBottom: `0.5px solid ${faint}` }}>
        <div className="r-nav-links">
          <Link href="/" style={navLink}>Home</Link>
          <Link href="/products" style={navLink}>Products</Link>
          <Link href="/inquiry/new" style={navLink}>Wholesale</Link>
          <Link href="/about" style={{ ...navLink, color: ink, borderBottom: `0.5px solid ${ink}`, paddingBottom: 1 }}>About</Link>
        </div>
        <Link href="/" style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 400, color: ink, letterSpacing: 1, textDecoration: "none" }}>
          Suzy Crystal Studio
        </Link>
        <div className="r-nav-right">
          <Link href="/cart" style={navLink}>Cart</Link>
        </div>
      </div>

      {/* ── 1. HERO ─────────────────────────────────────────────── */}
      <div style={{ padding: "72px 32px 68px", background: offWhite, borderBottom: `0.5px solid ${faint}` }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={sectionLabel}>About Us</div>
          <h1 style={h1Style}>
            Reliable Crystal<br />Wholesale Partner
          </h1>
          {/* Three accent pills */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 }}>
            {["Stable supply", "Consistent quality", "US-based support"].map((tag) => (
              <span key={tag} style={{ fontSize: 12, fontWeight: 600, color: accent, background: "#eef5f2", padding: "5px 12px", borderRadius: 2, letterSpacing: 0.3 }}>
                {tag}
              </span>
            ))}
          </div>
          <p style={{ ...bodyText, fontSize: 15, maxWidth: 580 }}>
            We are a wholesale supplier focused on natural crystal jewelry. Our goal is simple: make sourcing <strong style={{ color: ink, fontWeight: 600 }}>easier, more transparent, and more dependable</strong> for retailers.
          </p>
        </div>
      </div>

      {/* ── 2. TRUST SIGNAL CARDS ──────────────────────────────── */}
      <div style={{ background: "#fff", borderBottom: `0.5px solid ${faint}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "52px 32px" }}>
          <div style={sectionLabel}>Why buyers choose us</div>
          <div className="r-grid-3">
            {trustCards.map(({ label, body }) => (
              <div key={label} style={{ background: offWhite, border: `0.5px solid ${faint}`, borderRadius: 3, padding: "22px 20px" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: accent, marginBottom: 8, letterSpacing: 0.1 }}>{label}</div>
                <div style={{ fontSize: 13, color: mid, lineHeight: 1.65 }}>{body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── 3. PROBLEM → SOLUTION ──────────────────────────────── */}
      <div style={{ background: offWhite, borderBottom: `0.5px solid ${faint}` }}>
        <div className="r-split r-section-pad" style={{ maxWidth: 1100, margin: "0 auto", padding: "52px 32px", gap: 64 }}>
          <div>
            <div style={sectionLabel}>The problem</div>
            <h2 style={{ ...h2Style, fontSize: 22 }}>What buyers typically face</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {problems.map((item) => (
                <div key={item} style={{ display: "flex", gap: 10, alignItems: "flex-start", ...bodyText }}>
                  {grayDot}
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={sectionLabel}>How we address it</div>
            <h2 style={{ ...h2Style, fontSize: 22 }}>What we do differently</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {solutions.map(({ title, body }) => (
                <div key={title} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  {accentCheck}
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: ink, marginBottom: 3 }}>{title}</div>
                    <div style={{ ...bodyText, fontSize: 13 }}>{body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── 4. WHAT WE OFFER ───────────────────────────────────── */}
      <div style={{ background: "#fff", borderBottom: `0.5px solid ${faint}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "52px 32px" }}>
          <div style={sectionLabel}>Capabilities</div>
          <h2 style={h2Style}>What we offer</h2>
          <div className="r-grid-2">
            {offers.map(([title, body]) => (
              <div key={title} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                {accentCheck}
                <div>
                  <span style={{ fontSize: 14, fontWeight: 600, color: ink }}>{title}</span>
                  <span style={{ fontSize: 13, color: pale }}>{" — "}{body}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── 5. WHO WE WORK WITH + CLOSING ──────────────────────── */}
      <div style={{ background: offWhite, borderBottom: `0.5px solid ${faint}` }}>
        <div className="r-split r-section-pad" style={{ maxWidth: 1100, margin: "0 auto", padding: "52px 32px", gap: 64 }}>
          <div>
            <div style={sectionLabel}>Who we work with</div>
            <h2 style={{ ...h2Style, fontSize: 22 }}>Retailers who value natural materials and consistent supply</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
              {buyerTypes.map((item) => (
                <div key={item} style={{ display: "flex", gap: 10, alignItems: "center", ...bodyText }}>
                  {accentCheck}
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <p style={{ ...bodyText, fontSize: 13 }}>
              Whether you are just starting out or scaling an established store, we are designed to be a supplier you can return to — order after order.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 20 }}>
            <p style={bodyText}>
              We believe wholesale should be{" "}
              <strong style={{ color: ink, fontWeight: 600 }}>straightforward, transparent, and built on trust</strong>.
              Not transactional. Not complicated.
            </p>
            <p style={bodyText}>
              If you are looking for a <strong style={{ color: ink, fontWeight: 600 }}>dependable long-term crystal supplier</strong>, we are here to support your business at every stage.
            </p>
            <p style={{ fontSize: 12, color: pale, lineHeight: 1.6, paddingTop: 8, borderTop: `0.5px solid ${faint}` }}>
              Based in the United States, with direct access to sourcing channels in Asia.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: "64px 32px", textAlign: "center", background: "#fff" }}>
        <h2 style={{ ...h2Style, marginBottom: 12, fontSize: 24 }}>Start a conversation</h2>
        <p style={{ ...bodyText, marginBottom: 36, fontSize: 15 }}>
          Browse our catalog or submit an inquiry — quotes are free and we respond within 24 hours.
        </p>
        <div className="r-btn-group">
          <Link href="/products" style={{ padding: "13px 30px", background: ink, color: "#fff", fontSize: 12, fontWeight: 600, letterSpacing: 1.2, textTransform: "uppercase", textDecoration: "none", borderRadius: 2 }}>
            Browse catalog
          </Link>
          <Link href="/inquiry/new" style={{ padding: "13px 30px", background: "transparent", color: ink, fontSize: 12, fontWeight: 600, letterSpacing: 1.2, textTransform: "uppercase", textDecoration: "none", border: `1px solid ${ink}`, borderRadius: 2 }}>
            Request a quote
          </Link>
        </div>
      </div>

      {/* Connect with us */}
      <div style={{ borderTop: `0.5px solid ${faint}`, padding: "28px 32px", display: "flex", justifyContent: "center", alignItems: "center", gap: 20, background: "#fff" }}>
        <span style={{ fontSize: 10, letterSpacing: 1.8, textTransform: "uppercase", color: pale }}>Connect with us</span>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          {/* Facebook */}
          <a href="#" aria-label="Facebook" style={{ color: "#1877F2", display: "flex", lineHeight: 0 }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>
          {/* Instagram */}
          <a href="#" aria-label="Instagram" style={{ color: "#E1306C", display: "flex", lineHeight: 0 }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
          </a>
          {/* YouTube */}
          <a href="#" aria-label="YouTube" style={{ color: "#FF0000", display: "flex", lineHeight: 0 }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
              <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Footer */}
      <div style={{ borderTop: `0.5px solid ${faint}`, padding: "28px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", background: offWhite }}>
        <span style={{ fontFamily: "Georgia, serif", fontSize: 14, color: ink }}>Suzy Crystal Studio</span>
        <div style={{ display: "flex", gap: 24 }}>
          <Link href="/products" style={{ color: pale, textDecoration: "none", letterSpacing: 1, textTransform: "uppercase", fontSize: 11 }}>Products</Link>
          <Link href="/inquiry/new" style={{ color: pale, textDecoration: "none", letterSpacing: 1, textTransform: "uppercase", fontSize: 11 }}>Wholesale</Link>
          <Link href="/privacy" style={{ color: pale, textDecoration: "none", letterSpacing: 1, textTransform: "uppercase", fontSize: 11 }}>Privacy</Link>
          <Link href="/terms" style={{ color: pale, textDecoration: "none", letterSpacing: 1, textTransform: "uppercase", fontSize: 11 }}>Terms</Link>
        </div>
        <span style={{ fontSize: 11, color: pale }}>© {new Date().getFullYear()} Suzy Crystal Studio</span>
      </div>
    </div>
  );
}
