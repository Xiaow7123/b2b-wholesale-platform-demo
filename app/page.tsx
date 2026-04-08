import type { Metadata } from "next";
import Link from "next/link";
import FaqSection from "./components/FaqSection";
import { currentUser } from "@clerk/nextjs/server";
import { getProducts } from "@/app/actions/product";
import { getSiteSettings } from "@/app/actions/settings";

export const metadata: Metadata = {
  title: "Crystal Jewelry Wholesale Supplier",
  description: "Reliable wholesale crystal jewelry for retailers, resellers, and gift businesses. Low MOQ, dual fulfillment (US & China), quotes within 24h.",
  openGraph: {
    title: "Suzy Crystal Studio — Crystal Jewelry Wholesale",
    description: "Reliable wholesale crystal jewelry for retailers, resellers, and gift businesses.",
  },
};

export default async function HomePage() {
  const [allProducts, user, siteSettings] = await Promise.all([getProducts(), currentUser(), getSiteSettings()]);
  const featured = allProducts.slice(0, 4).map((p) => ({
    ...p,
    variants: p.variants.map((v) => ({ ...v, price: Number(v.price) })),
  }));

  const s: Record<string, React.CSSProperties> = {
    promoBar: { background: "#1a1a1a", textAlign: "center", padding: "10px", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,.75)" },
    nav: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 32px", borderBottom: "0.5px solid #ccc" },
    navLinks: { display: "flex", gap: 28 },
    navLink: { fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" },
    navLogo: { fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 400, color: "#1a1a1a", letterSpacing: 1, textDecoration: "none" },
    navIcons: { display: "flex", gap: 18, alignItems: "center" },
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: "#fff", color: "#1a1a1a" }}>

      {/* Promo bar */}
      <div style={s.promoBar}>Free shipping on wholesale orders above $500 · Quotes within 24h</div>

      {/* Nav */}
      <div className="r-nav" style={{ borderBottom: "0.5px solid #ccc" }}>
        <div className="r-nav-links">
          <Link href="/" style={{ ...s.navLink, color: "#1a1a1a", borderBottom: "0.5px solid #1a1a1a", paddingBottom: 1 }}>Home</Link>
          <Link href="/products" style={s.navLink}>Products</Link>
          <Link href="/inquiry/new" style={s.navLink}>Wholesale</Link>
          <Link href="/about" style={s.navLink}>About</Link>
        </div>
        <Link href="/" style={s.navLogo}>Suzy Crystal Studio</Link>
        <div className="r-nav-right">
          <Link href="/cart" style={{ ...s.navLink, color: "#666" }}>Cart</Link>
          {user ? (
            <Link href="/buyer/dashboard" style={{ ...s.navLink, color: "#1a1a1a" }}>
              {user.firstName ?? user.emailAddresses[0]?.emailAddress}
            </Link>
          ) : (
            <>
              <Link href="/login" style={{ ...s.navLink, color: "#666" }}>Sign in</Link>
              <Link href="/register" style={{ ...s.navLink, color: "#1a1a1a", border: "0.5px solid #1a1a1a", padding: "5px 12px" }}>Register</Link>
            </>
          )}
        </div>
      </div>

      {/* Hero */}
      <div style={{ width: "100%", aspectRatio: "16/7", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {siteSettings.hero_image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={siteSettings.hero_image} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        )}
        <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,.1)" }} />
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: 32 }}>
          <p style={{ fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase", color: "#1a1a1a", marginBottom: 14 }}>Crystal jewelry wholesale</p>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: 40, fontWeight: 400, color: "#1a1a1a", lineHeight: 1.15, marginBottom: 14 }}>
            Reliable crystal supply<br />for retailers &amp; resellers
          </h1>
          <p style={{ fontSize: 14, color: "#1a1a1a", marginBottom: 28, lineHeight: 1.7, maxWidth: 520, marginLeft: "auto", marginRight: "auto" }}>
            <strong style={{ color: "#1a1a1a", fontWeight: 600 }}>MOQ from 10 pcs.</strong> Wholesale quotes within 24 hours. Retail-ready packaging included. Serving boutiques, gift shops, online sellers, and wellness retailers.
          </p>
          <div className="r-hero-btns">
            <Link href="/inquiry/new" style={{ padding: "12px 28px", background: "#1a1a1a", color: "#fff", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", textDecoration: "none", display: "inline-block" }}>
              Request wholesale quote
            </Link>
            <Link href="/products" style={{ padding: "11px 24px", background: "transparent", color: "#1a1a1a", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", border: "0.5px solid #1a1a1a", textDecoration: "none", display: "inline-block" }}>
              Browse catalog
            </Link>
          </div>
        </div>
      </div>

      {/* Trust bar */}
      <div className="r-trust-bar" style={{ background: "#1a1a1a", borderTop: "0.5px solid #333", borderBottom: "0.5px solid #333", padding: "20px 32px" }}>
        {["MOQ from 10 pcs", "Ships from U.S.", "Quotes within 24h", "Custom curation available", "Retail-ready packaging"].map((label, i, arr) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, justifyContent: "center", padding: "0 16px", borderRight: i < arr.length - 1 ? "0.5px solid rgba(255,255,255,.15)" : "none" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,.5)", flexShrink: 0 }} />
            <span style={{ fontSize: 14, letterSpacing: 0.8, fontWeight: 600, color: "#fff" }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Split sections */}
      {[
        {
          side: "right",
          kicker: "What we supply — 01",
          h2: <>Loose beads<br />&amp; strands</>,
          body: "Loose crystal beads and strands for custom assembly and resale. Suitable for boutiques, workshops, and DIY product lines. Available in rose quartz, amethyst, labradorite, and obsidian. MOQ from 10 strands.",
          category: "Beads",
          imgBg: "#e8e2da",
          imgUrl: siteSettings.category_beads,
        },
        {
          side: "left",
          kicker: "What we supply — 02",
          h2: <>Crystal bracelets</>,
          body: "Finished crystal bracelets ready for retail display. Elastic cord construction in consistent sizing. Suitable for boutiques and gift shops. Available as individual styles or mixed-crystal assortments. MOQ 10 pcs per style.",
          category: "Bracelets",
          imgBg: "#e4ddd8",
          imgUrl: siteSettings.category_bracelets,
        },
        {
          side: "right",
          kicker: "What we supply — 03",
          h2: <>Gift-ready sets</>,
          body: "Packaged crystal sets with retail-ready kraft boxes and branded cards. Suitable for gift shops, holiday buying, and impulse purchase displays. Available in multiple crystal combinations. MOQ 5 sets per style.",
          category: "Gift Sets",
          imgBg: "#ede8e0",
          imgUrl: siteSettings.category_gifts,
        },
      ].map(({ side, kicker, h2, body, category, imgBg, imgUrl }) => (
        <div key={kicker} className="r-split" style={{ minHeight: 400 }}>
          {side === "left" && (
            <div style={{ padding: "56px 48px", display: "flex", flexDirection: "column", justifyContent: "center", background: "#faf9f7" }}>
              <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#999", marginBottom: 12 }}>{kicker}</p>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 400, color: "#1a1a1a", lineHeight: 1.2, marginBottom: 12 }}>{h2}</h2>
              <p style={{ fontSize: 13, color: "#666", lineHeight: 1.75, marginBottom: 24 }}>{body}</p>
              <Link href={`/products?category=${encodeURIComponent(category)}`} style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#1a1a1a", borderBottom: "0.5px solid #1a1a1a", paddingBottom: 2, textDecoration: "none", display: "inline-block" }}>
                Explore products →
              </Link>
            </div>
          )}
          <div style={{ height: 480, background: imgBg, overflow: "hidden", position: "relative" }}>
            {imgUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={imgUrl} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            )}
          </div>
          {side === "right" && (
            <div style={{ padding: "56px 48px", display: "flex", flexDirection: "column", justifyContent: "center", background: "#fff" }}>
              <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#999", marginBottom: 12 }}>{kicker}</p>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 400, color: "#1a1a1a", lineHeight: 1.2, marginBottom: 12 }}>{h2}</h2>
              <p style={{ fontSize: 13, color: "#666", lineHeight: 1.75, marginBottom: 24 }}>{body}</p>
              <Link href={`/products?category=${encodeURIComponent(category)}`} style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#1a1a1a", borderBottom: "0.5px solid #1a1a1a", paddingBottom: 2, textDecoration: "none", display: "inline-block" }}>
                Explore products →
              </Link>
            </div>
          )}
        </div>
      ))}

      {/* Featured products */}
      {featured.length > 0 && (
        <>
          <div style={{ padding: "48px 32px 0", textAlign: "center" }}>
            <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#999", marginBottom: 10 }}>Top-selling styles</p>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 400, color: "#1a1a1a", lineHeight: 1.2, marginBottom: 8 }}>What sells well in boutiques</h2>
            <p style={{ fontSize: 13, color: "#666", lineHeight: 1.7, maxWidth: 440, margin: "0 auto 36px" }}>
              Consistently reordered by boutiques and gift shop buyers. All available for direct purchase or wholesale inquiry.
            </p>
          </div>
          <div className="r-products-grid" style={{ gridTemplateColumns: `repeat(${Math.min(featured.length, 4)}, 1fr)`, background: "#ccc" }}>
            {featured.map((p) => {
              const lowestPrice = p.variants[0]?.price;
              const lowestMoq = p.variants[0]?.moq;
              return (
                <Link key={p.id} href={`/products/${p.slug}`} style={{ background: "#fff", textDecoration: "none", color: "inherit", display: "block" }}>
                  <div style={{ aspectRatio: "1/1", background: "#f3f0eb", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {p.images?.[0] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.images[0]} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
                    ) : (
                      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#ccc" }}>No image</span>
                      </div>
                    )}
                  </div>
                  <div style={{ padding: "14px 16px 18px" }}>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 14, color: "#1a1a1a", marginBottom: 4 }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: "#999", marginBottom: 8 }}>{p.category}{lowestMoq ? ` · MOQ ${lowestMoq} pcs` : ""}</div>
                    {lowestPrice != null && (
                      <div style={{ fontSize: 12, color: "#666" }}>From ${lowestPrice.toFixed(2)} / pc</div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
          <div style={{ textAlign: "center", padding: 28, borderBottom: "0.5px solid #e0ddd8" }}>
            <Link href="/products" style={{ padding: "11px 24px", background: "transparent", color: "#1a1a1a", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", border: "0.5px solid #1a1a1a", textDecoration: "none", display: "inline-block" }}>
              Browse full catalog
            </Link>
          </div>
        </>
      )}

      {/* Who we work with */}
      <div style={{ background: "#faf9f7", borderTop: "0.5px solid #e0ddd8", borderBottom: "0.5px solid #e0ddd8", padding: "56px 32px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#999", marginBottom: 10 }}>Who we work with</p>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 400, color: "#1a1a1a", marginBottom: 6 }}>Built for retail &amp; resale buyers</h2>
            <p style={{ fontSize: 13, color: "#666", lineHeight: 1.7 }}>We supply crystal jewelry to independent retailers, resellers, and small businesses across the U.S. and internationally.</p>
          </div>
          <div className="r-grid-3" style={{ gap: 1, background: "#e0ddd8", border: "0.5px solid #e0ddd8" }}>
            {[
              { title: "Boutiques & gift shops", desc: "Independent retail stores looking for consistent wholesale supply with small MOQ and retail-ready packaging." },
              { title: "Online sellers & resellers", desc: "E-commerce businesses and marketplace sellers sourcing wholesale crystal products for resale." },
              { title: "Wellness & lifestyle stores", desc: "Yoga studios, wellness centers, and holistic shops sourcing crystals for retail display and gifting." },
            ].map(({ title, desc }) => (
              <div key={title} style={{ background: "#fff", padding: "24px 20px" }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#999", marginBottom: 14 }} />
                <div style={{ fontSize: 14, fontWeight: 500, color: "#1a1a1a", marginBottom: 6 }}>{title}</div>
                <div style={{ fontSize: 12, color: "#666", lineHeight: 1.65 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How to order */}
      <div style={{ padding: "56px 32px", textAlign: "center" }}>
        <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#999", marginBottom: 10 }}>How to order</p>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 400, color: "#1a1a1a", marginBottom: 8 }}>Simple wholesale process</h2>
        <p style={{ fontSize: 13, color: "#666", lineHeight: 1.7, maxWidth: 440, margin: "0 auto 40px" }}>No account required. Submit an inquiry and receive a quote within 24 hours.</p>
        <div className="r-steps-grid" style={{ gap: 0 }}>
          {[
            { num: "01", title: "Submit inquiry", desc: "Tell us which styles and quantities you need. No account or commitment required." },
            { num: "02", title: "Receive quote", desc: "Custom wholesale pricing sent to your email within 24 hours." },
            { num: "03", title: "Confirm & pay", desc: "Accept the quote, confirm your shipping address, and complete payment securely." },
            { num: "04", title: "We ship", desc: "Order packed and dispatched. Tracking number sent directly to your inbox." },
          ].map(({ num, title, desc }, i) => (
            <div key={num} style={{ padding: "0 24px", borderRight: i < 3 ? "0.5px solid #e0ddd8" : "none" }}>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 28, color: "#e0ddd8", marginBottom: 12 }}>{num}</div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a", marginBottom: 6 }}>{title}</div>
              <div style={{ fontSize: 12, color: "#666", lineHeight: 1.7 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <FaqSection />

      {/* CTA */}
      <div style={{ background: "#f3f0eb", padding: "72px 32px", textAlign: "center", borderTop: "0.5px solid #e0ddd8" }}>
        <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#999", marginBottom: 10 }}>Get started</p>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 32, fontWeight: 400, color: "#1a1a1a", marginBottom: 10, lineHeight: 1.2 }}>Ready to place a wholesale order?</h2>
        <p style={{ fontSize: 13, color: "#666", marginBottom: 28, lineHeight: 1.7, maxWidth: 400, marginLeft: "auto", marginRight: "auto" }}>
          Submit an inquiry — no account needed. We&apos;ll send a custom quote within 24 hours.
        </p>
        <div className="r-btn-group">
          <Link href="/inquiry/new" style={{ padding: "12px 28px", background: "#1a1a1a", color: "#fff", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", textDecoration: "none", display: "inline-block" }}>
            Request wholesale quote
          </Link>
          <Link href="/products" style={{ padding: "11px 24px", background: "transparent", color: "#1a1a1a", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", border: "0.5px solid #1a1a1a", textDecoration: "none", display: "inline-block" }}>
            Browse catalog
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="r-footer-grid" style={{ padding: "40px 32px", borderTop: "0.5px solid #e0ddd8" }}>
        <div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 18, color: "#1a1a1a", letterSpacing: 1, marginBottom: 10 }}>Suzy Crystal Studio</div>
          <p style={{ fontSize: 12, color: "#999", lineHeight: 1.6, maxWidth: 200 }}>Crystal jewelry wholesale supplier for retailers, resellers, and gift businesses.</p>
          <div style={{ marginTop: 18 }}>
            <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "#bbb", marginBottom: 10 }}>Follow us</div>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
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
        </div>
        <div>
          <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#1a1a1a", marginBottom: 14 }}>Products</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {[["All products", "/products"], ["Bracelets", "/products?category=Bracelets"], ["Necklaces", "/products?category=Necklaces"], ["Gift sets", "/products?category=Gift+Sets"]].map(([label, href]) => (
              <Link key={label} href={href} style={{ fontSize: 13, color: "#666", textDecoration: "none" }}>{label}</Link>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#1a1a1a", marginBottom: 14 }}>Wholesale</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {[["Request a quote", "/inquiry/new"], ["Browse catalog", "/products"], ["Contact", "/inquiry/new"]].map(([label, href]) => (
              <Link key={label} href={href} style={{ fontSize: 13, color: "#666", textDecoration: "none" }}>{label}</Link>
            ))}
          </div>
        </div>
      </div>
      <div style={{ padding: "16px 32px", borderTop: "0.5px solid #e0ddd8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11, color: "#999" }}>© {new Date().getFullYear()} Suzy Crystal Studio</span>
        <div style={{ display: "flex", gap: 20 }}>
          <Link href="/privacy" style={{ fontSize: 11, color: "#999", textDecoration: "none" }}>Privacy Policy</Link>
          <Link href="/terms" style={{ fontSize: 11, color: "#999", textDecoration: "none" }}>Terms</Link>
          <span style={{ fontSize: 11, color: "#999" }}>hello@suzycrystal.com</span>
        </div>
      </div>

    </div>
  );
}
