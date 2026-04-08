import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductBySlug, getProducts } from "@/app/actions/product";
import AddToCartForm from "./components/AddToCartForm";
import ImageGallery from "./components/ImageGallery";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} — Wholesale`,
    description: product.description
      ? product.description.slice(0, 155)
      : `Wholesale ${product.name} — MOQ-friendly pricing, consistent quality. Request a quote or order directly.`,
  };
}

const checkSvg = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2.5 7l3 3 6-6" stroke="#999" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [product, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
  ]);
  if (!product || !product.isActive) notFound();

  const serialized = {
    ...product,
    variants: product.variants.map((v) => ({
      ...v,
      price: Number(v.price),
    })),
  };

  // Same category first, then fill with other products
  const sameCategory = allProducts.filter((p) => p.slug !== slug && p.isActive && p.category === product.category);
  const otherCategory = allProducts.filter((p) => p.slug !== slug && p.isActive && p.category !== product.category);
  const related = [...sameCategory, ...otherCategory]
    .slice(0, 4)
    .map((p) => ({ ...p, variants: p.variants.map((v) => ({ ...v, price: Number(v.price) })) }));

  const suitableItems = product.suitableFor
    ? product.suitableFor.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  const specRows: [string, string][] = [
    ["Material", product.material ?? ""],
    ["Packaging", product.packaging ?? ""],
    ["Size / Spec", product.size ?? ""],
    ["Ships from", product.shipsFrom ?? ""],
  ].filter(([, v]) => v) as [string, string][];

  const hasSpecs = specRows.length > 0 || product.isNatural || product.isHandmade || product.customizable || suitableItems.length > 0;

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: "#fff", color: "#1a1a1a", minHeight: "100vh" }}>

      {/* Promo bar */}
      <div style={{ background: "#1a1a1a", textAlign: "center", padding: "10px", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,.75)" }}>
        Free shipping on wholesale orders above $500 · Custom quotes within 24h
      </div>

      {/* Nav */}
      <div className="r-nav" style={{ borderBottom: "0.5px solid #ccc" }}>
        <div className="r-nav-links">
          <Link href="/" style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" }}>Home</Link>
          <Link href="/products" style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#1a1a1a", textDecoration: "none", borderBottom: "0.5px solid #1a1a1a", paddingBottom: 1 }}>Products</Link>
          <Link href="/inquiry/new" style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" }}>Wholesale</Link>
          <Link href="/about" style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#666", textDecoration: "none" }}>About</Link>
        </div>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 18, letterSpacing: 1 }}>Suzy Crystal Studio</div>
        <div className="r-nav-right">
          <Link href="/cart" style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#666", textDecoration: "none" }}>Cart</Link>
        </div>
      </div>

      {/* Breadcrumb */}
      <div style={{ padding: "14px 32px", fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#999", borderBottom: "0.5px solid #e0ddd8" }}>
        <Link href="/products" style={{ color: "#999", textDecoration: "none" }}>Products</Link>
        {" / "}
        <Link href={`/products?category=${encodeURIComponent(product.category)}`} style={{ color: "#999", textDecoration: "none" }}>{product.category}</Link>
        {" / "}
        <span style={{ color: "#1a1a1a" }}>{product.name}</span>
      </div>

      {/* Product — 2 col layout, no outer padding gap */}
      <div className="r-product-detail" style={{ maxWidth: 1200, margin: "0 auto", padding: 0, gap: 0 }}>

        {/* Left: image column */}
        <div style={{ padding: "28px 28px 28px 32px", borderRight: "0.5px solid #e0ddd8", background: "#faf9f7" }}>
          <ImageGallery images={product.images ?? []} name={product.name} />
        </div>

        {/* Right: info column */}
        <div style={{ padding: "36px 40px", display: "flex", flexDirection: "column", gap: 0 }}>
          <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "#999", marginBottom: 8 }}>{product.category}</div>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: 30, fontWeight: 400, marginBottom: 14, lineHeight: 1.2 }}>{product.name}</h1>

          {product.description && (
            <p style={{ fontSize: 13, color: "#666", lineHeight: 1.7, marginBottom: 20, paddingBottom: 20, borderBottom: "0.5px solid #e0ddd8" }}>{product.description}</p>
          )}

          {serialized.variants.length === 0 ? (
            <div style={{ fontSize: 13, color: "#999", padding: "20px 0" }}>
              No variants available.{" "}
              <Link href="/inquiry/new" style={{ color: "#1a1a1a" }}>Request a custom quote</Link>.
            </div>
          ) : (
            <AddToCartForm product={serialized} />
          )}

          {/* Suitable for */}
          {suitableItems.length > 0 && (
            <div style={{ marginTop: 24, paddingTop: 24, borderTop: "0.5px solid #e0ddd8" }}>
              <div style={{ fontSize: 11, letterSpacing: 0.8, textTransform: "uppercase", color: "#999", marginBottom: 10 }}>Suitable for</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {suitableItems.map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#666" }}>
                    {checkSvg}{item}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginTop: 24, paddingTop: 24, borderTop: "0.5px solid #e0ddd8" }}>
            <div style={{ fontSize: 11, color: "#999", lineHeight: 1.8 }}>
              Need a larger order or custom specifications?{" "}
              <Link href="/inquiry/new" style={{ color: "#1a1a1a" }}>Request a wholesale quote →</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Below-fold: specs */}
      {hasSpecs && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderTop: "0.5px solid #e0ddd8", maxWidth: 1200, margin: "0 auto" }}>
          {/* Product details */}
          <div style={{ padding: "32px 40px", borderRight: "0.5px solid #e0ddd8" }}>
            <div style={{ fontSize: 15, fontWeight: 500, color: "#1a1a1a", marginBottom: 16 }}>Product details</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {specRows.map(([key, val]) => (
                <div key={key} style={{ display: "flex", gap: 6, fontSize: 13, lineHeight: 1.5 }}>
                  <span style={{ color: "#999", whiteSpace: "nowrap" }}>{key}</span>
                  <span style={{ margin: "0 6px", color: "#ccc" }}>·</span>
                  <span style={{ color: "#1a1a1a" }}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Wholesale info */}
          <div style={{ padding: "32px 40px" }}>
            <div style={{ fontSize: 15, fontWeight: 500, color: "#1a1a1a", marginBottom: 16 }}>Wholesale info</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {product.isNatural && (
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#666" }}>{checkSvg}Natural stone</div>
              )}
              {product.isHandmade && (
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#666" }}>{checkSvg}Handmade</div>
              )}
              {product.customizable && (
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#666" }}>{checkSvg}Custom orders supported</div>
              )}
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#666" }}>{checkSvg}Bulk discount available for large orders</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#666" }}>{checkSvg}Free shipping on orders above $500</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#666" }}>{checkSvg}Quote within 24h for custom pricing</div>
            </div>
          </div>
        </div>
      )}

      {/* Related products */}
      {related.length > 0 && (
        <div style={{ padding: "40px 32px", borderTop: "0.5px solid #e0ddd8", background: "#faf9f7" }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 24, maxWidth: 1200, margin: "0 auto 24px" }}>
            <span style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 400, color: "#1a1a1a" }}>You may also like</span>
            <Link href="/products" style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#999", textDecoration: "none" }}>View all →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(related.length, 4)}, 1fr)`, gap: 1, background: "#ccc", maxWidth: 1200, margin: "0 auto" }}>
            {related.map((p) => (
              <Link key={p.id} href={`/products/${p.slug}`} style={{ textDecoration: "none", background: "#fff", display: "block" }}>
                <div style={{ position: "relative", paddingBottom: "100%", background: "#f3f0eb", overflow: "hidden" }}>
                  {p.images?.[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.images[0]} alt={p.name} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }} />
                  ) : (
                    <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#ccc", letterSpacing: 1, textTransform: "uppercase" }}>No image</span>
                  )}
                </div>
                <div style={{ padding: "12px 14px 16px" }}>
                  <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "#999", marginBottom: 4 }}>{p.category}</div>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 13, color: "#1a1a1a", marginBottom: 6 }}>{p.name}</div>
                  {p.variants[0] && (
                    <div style={{ fontSize: 12, color: "#666" }}>from ${p.variants[0].price.toFixed(2)}</div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
