"use server";

import { prisma } from "@/lib/prisma";

// ─── Types ────────────────────────────────────────────────

export type VariantInput = {
  title: string;
  sku?: string;
  price: number;
  moq: number;
  isActive?: boolean;
};

export type ProductInput = {
  name: string;
  slug: string;
  description?: string;
  category: string;
  images?: string[];
  isActive?: boolean;
  // Specs
  material?: string;
  packaging?: string;
  size?: string;
  suitableFor?: string;
  isNatural?: boolean;
  isHandmade?: boolean;
  customizable?: boolean;
  shipsFrom?: string;
};

// ─── Public ───────────────────────────────────────────────

export async function getProducts(params?: { category?: string }) {
  return prisma.product.findMany({
    where: {
      isActive: true,
      ...(params?.category ? { category: params.category } : {}),
    },
    include: {
      variants: {
        where: { isActive: true },
        orderBy: { price: "asc" },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: {
      variants: {
        where: { isActive: true },
        orderBy: { price: "asc" },
      },
    },
  });
}

export async function getCategories(): Promise<string[]> {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    select: { category: true },
    distinct: ["category"],
    orderBy: { category: "asc" },
  });
  return products.map((p) => p.category);
}

// ─── Admin ────────────────────────────────────────────────

export async function getProductsAdmin() {
  return prisma.product.findMany({
    include: {
      variants: { orderBy: { price: "asc" } },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getProductAdmin(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: { variants: { orderBy: { price: "asc" } } },
  });
}

export async function createProduct(data: ProductInput) {
  const p = await prisma.product.create({
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
      category: data.category,
      images: data.images ?? [],
      isActive: data.isActive ?? true,
      material: data.material,
      packaging: data.packaging,
      size: data.size,
      suitableFor: data.suitableFor,
      isNatural: data.isNatural,
      isHandmade: data.isHandmade,
      customizable: data.customizable,
      shipsFrom: data.shipsFrom,
    },
    include: { variants: true },
  });
  return { ...p, variants: p.variants.map((v) => ({ ...v, price: Number(v.price) })) };
}

export async function updateProduct(id: string, data: Partial<ProductInput>) {
  const p = await prisma.product.update({
    where: { id },
    data,
    include: { variants: { orderBy: { price: "asc" } } },
  });
  return { ...p, variants: p.variants.map((v) => ({ ...v, price: Number(v.price) })) };
}

export async function deleteProduct(id: string) {
  return prisma.product.delete({ where: { id } });
}

// ─── Variants ─────────────────────────────────────────────

export async function createVariant(productId: string, data: VariantInput) {
  const v = await prisma.productVariant.create({
    data: {
      productId,
      title: data.title,
      sku: data.sku || null,
      price: data.price,
      moq: data.moq,
      isActive: data.isActive ?? true,
    },
  });
  return { ...v, price: Number(v.price) };
}

export async function updateVariant(id: string, data: Partial<VariantInput>) {
  const v = await prisma.productVariant.update({
    where: { id },
    data: {
      ...(data.title !== undefined && { title: data.title }),
      ...(data.sku !== undefined && { sku: data.sku || null }),
      ...(data.price !== undefined && { price: data.price }),
      ...(data.moq !== undefined && { moq: data.moq }),
      ...(data.isActive !== undefined && { isActive: data.isActive }),
    },
  });
  return { ...v, price: Number(v.price) };
}

export async function deleteVariant(id: string) {
  return prisma.productVariant.delete({ where: { id } });
}
