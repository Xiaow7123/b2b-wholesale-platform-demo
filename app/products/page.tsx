import type { Metadata } from "next";
import Link from "next/link";
import { getProducts, getCategories } from "@/app/actions/product";

export const metadata: Metadata = {
  title: "Wholesale Crystal Jewelry Catalog",
  description: "Browse wholesale crystal jewelry — bracelets, necklaces, gift sets, and more. MOQ-friendly pricing, consistent quality, US-based support.",
};

interface PageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const { category } = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts(category ? { category } : undefined),
    getCategories(),
  ]);

  const allCount = await getProducts().then((p) => p.length);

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

      {/* Page header */}
      <div style={{ padding: "32px 32px 24px", borderBottom: "0.5px solid #e0ddd8" }}>
        <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#999", marginBottom: 12 }}>
          Home &nbsp;/&nbsp; <span style={{ color: "#1a1a1a" }}>Products</span>
        </div>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 400 }}>
          {category ?? "All products"}
        </h1>
      </div>

      <div className="r-catalog" style={{ padding: 0, gap: 0 }}>

        {/* Sidebar */}
        <div style={{ borderRight: "0.5px solid #e0ddd8", padding: "28px 24px", background: "#faf9f7" }}>
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#999", marginBottom: 14 }}>Category</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Link
                href="/products"
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "7px 10px", borderRadius: 4, fontSize: 13, textDecoration: "none",
                  background: !category ? "#1a1a1a" : "transparent",
                  color: !category ? "#fff" : "#666",
                }}
              >
                All <span style={{ fontSize: 11, opacity: 0.6 }}>{allCount}</span>
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/products?category=${encodeURIComponent(cat)}`}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "7px 10px", borderRadius: 4, fontSize: 13, textDecoration: "none",
                    background: category === cat ? "#1a1a1a" : "transparent",
                    color: category === cat ? "#fff" : "#666",
                  }}
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          <div style={{ borderTop: "0.5px solid #e0ddd8", paddingTop: 24 }}>
            <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#999", marginBottom: 10 }}>Need a custom order?</div>
            <p style={{ fontSize: 12, color: "#666", lineHeight: 1.7, marginBottom: 12 }}>
              For large volumes or custom specifications, request a wholesale quote.
            </p>
            <Link href="/inquiry/new" style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#1a1a1a", textDecoration: "none", borderBottom: "0.5px solid #1a1a1a", paddingBottom: 1 }}>
              Request quote →
            </Link>
          </div>
        </div>

        {/* Main */}
        <div style={{ padding: "24px 28px" }}>
          <div style={{ fontSize: 13, color: "#999", marginBottom: 20 }}>
            {products.length} product{products.length !== 1 ? "s" : ""}
          </div>

          {products.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", fontSize: 13, color: "#999" }}>
              No products in this category yet.
            </div>
          ) : (
            <div className="r-products-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)", background: "#e0ddd8" }}>
              {products.map((product) => {
                const lowestVariant = product.variants[0];
                return (
                  <div key={product.id} style={{ background: "#fff" }}>
                    <Link href={`/products/${product.slug}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                      <div style={{ aspectRatio: "1/1", background: "#f3f0eb", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                        {product.images?.[0] ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={product.images[0]} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
                        ) : (
                          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <span style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#ccc" }}>No image</span>
                          </div>
                        )}
                      </div>
                    </Link>
                    <div style={{ padding: "14px 16px 16px" }}>
                      <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "#999", marginBottom: 5 }}>{product.category}</div>
                      <Link href={`/products/${product.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                        <div style={{ fontFamily: "Georgia, serif", fontSize: 15, color: "#1a1a1a", marginBottom: 8, lineHeight: 1.3 }}>{product.name}</div>
                      </Link>
                      {lowestVariant ? (
                        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 12 }}>
                          <span style={{ fontSize: 14, color: "#1a1a1a" }}>
                            {product.variants.length > 1 ? "From " : ""}${lowestVariant.price.toFixed(2)}
                          </span>
                          <span style={{ fontSize: 11, color: "#999" }}>MOQ {lowestVariant.moq}</span>
                        </div>
                      ) : (
                        <div style={{ fontSize: 13, color: "#999", marginBottom: 12 }}>No variants</div>
                      )}
                      <Link
                        href={`/products/${product.slug}`}
                        style={{ display: "block", width: "100%", padding: "9px", background: "transparent", border: "0.5px solid #e0ddd8", fontSize: 11, letterSpacing: 1.2, textTransform: "uppercase", color: "#1a1a1a", cursor: "pointer", textAlign: "center", textDecoration: "none" }}
                      >
                        View product
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
