"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { addToCart } from "@/app/actions/cart";

type Variant = {
  id: string;
  title: string;
  price: number;
  moq: number;
};

type Product = {
  id: string;
  name: string;
  slug: string;
  variants: Variant[];
};

interface Props {
  product: Product;
}

export default function AddToCartForm({ product }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [selectedId, setSelectedId] = useState(product.variants[0]?.id ?? "");
  const [inputVal, setInputVal] = useState(String(product.variants[0]?.moq ?? 1));
  const [added, setAdded] = useState(false);

  const selected = product.variants.find((v) => v.id === selectedId) ?? product.variants[0];
  // qty is always derived from inputVal — single source of truth
  const qty = Math.max(selected?.moq ?? 1, parseInt(inputVal) || (selected?.moq ?? 1));

  function handleVariantChange(id: string) {
    const v = product.variants.find((v) => v.id === id);
    setSelectedId(id);
    if (v) setInputVal(String(v.moq));
  }

  function decrement() {
    setInputVal(String(Math.max(selected.moq, qty - 1)));
  }

  function increment() {
    setInputVal(String(qty + 1));
  }

  function handleAdd() {
    if (!selected) return;
    startTransition(async () => {
      await addToCart({
        variantId: selected.id,
        productId: product.id,
        productSlug: product.slug,
        productName: product.name,
        variantTitle: selected.title,
        price: selected.price,
        moq: selected.moq,
        qty,
      });
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
      router.refresh();
    });
  }

  if (!selected) return null;

  const inputStyle: React.CSSProperties = {
    padding: "9px 12px", fontSize: 13, border: "0.5px solid #ccc",
    borderRadius: 2, background: "#fff", color: "#1a1a1a", fontFamily: "inherit",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* Variant selector */}
      {product.variants.length > 1 && (
        <div>
          <div style={{ fontSize: 11, letterSpacing: 0.8, textTransform: "uppercase", color: "#999", marginBottom: 8 }}>Variant</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {product.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => handleVariantChange(v.id)}
                style={{
                  padding: "7px 14px", fontSize: 12, borderRadius: 2, cursor: "pointer",
                  fontFamily: "inherit", border: "0.5px solid",
                  borderColor: selectedId === v.id ? "#1a1a1a" : "#ccc",
                  background: selectedId === v.id ? "#1a1a1a" : "transparent",
                  color: selectedId === v.id ? "#fff" : "#666",
                }}
              >
                {v.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price + MOQ */}
      <div>
        <div style={{ fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase", color: "#999", marginBottom: 6 }}>Wholesale price, starts from</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <span style={{ fontSize: 24, color: "#1a1a1a" }}>${selected.price.toFixed(2)}</span>
          <span style={{ fontSize: 12, color: "#999" }}>/ unit &nbsp;·&nbsp; MOQ {selected.moq}</span>
        </div>
      </div>

      {/* Qty + Add button */}
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", border: "0.5px solid #ccc", borderRadius: 2 }}>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={decrement}
            style={{ width: 36, height: 38, fontSize: 16, background: "transparent", border: "none", cursor: "pointer", color: "#666", opacity: qty <= selected.moq ? 0.3 : 1 }}
          >
            −
          </button>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={inputVal}
            onChange={(e) => {
              setInputVal(e.target.value.replace(/[^0-9]/g, ""));
            }}
            onBlur={() => {
              const v = parseInt(inputVal);
              const valid = isNaN(v) ? selected.moq : Math.max(selected.moq, v);
              setInputVal(String(valid));
            }}
            style={{ ...inputStyle, width: 60, textAlign: "center", border: "none", borderLeft: "0.5px solid #e0ddd8", borderRight: "0.5px solid #e0ddd8", borderRadius: 0 }}
          />
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={increment}
            style={{ width: 36, height: 38, fontSize: 16, background: "transparent", border: "none", cursor: "pointer", color: "#666" }}
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={isPending}
          style={{
            flex: 1, padding: "10px 20px", fontSize: 12, letterSpacing: 1.2,
            textTransform: "uppercase", background: added ? "#2a7a4a" : "#1a1a1a",
            color: "#fff", border: "none", borderRadius: 2, cursor: isPending ? "default" : "pointer",
            fontFamily: "inherit", opacity: isPending ? 0.7 : 1, transition: "background 0.2s",
          }}
        >
          {isPending ? "Adding…" : added ? "Added ✓" : "Add to cart"}
        </button>
      </div>

      <div style={{ fontSize: 11, color: "#999" }}>
        Subtotal: ${(selected.price * qty).toFixed(2)} for {qty} units
      </div>
    </div>
  );
}
