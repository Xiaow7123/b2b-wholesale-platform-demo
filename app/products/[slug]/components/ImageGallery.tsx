"use client";

import { useState } from "react";

interface Props {
  images: string[];
  name: string;
}

export default function ImageGallery({ images, name }: Props) {
  const [selected, setSelected] = useState(0);

  if (images.length === 0) {
    return (
      <div style={{ aspectRatio: "1/1", background: "#f3f0eb", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#ccc" }}>No image</span>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {/* Main image */}
      <div style={{ background: "#f3f0eb", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[selected]}
          alt={name}
          style={{ width: "100%", height: "auto", display: "block", objectFit: "contain" }}
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div style={{ display: "flex", gap: 8 }}>
          {images.map((url, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              style={{
                width: 72, height: 72, padding: 0, border: "none",
                outline: i === selected ? "2px solid #1a1a1a" : "1px solid #e0ddd8",
                outlineOffset: i === selected ? 2 : 0,
                cursor: "pointer", background: "#f3f0eb", overflow: "hidden", flexShrink: 0,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
