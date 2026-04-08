"use server";

import { prisma } from "@/lib/prisma";

export async function getBuyerOrders(email: string) {
  const orders = await prisma.order.findMany({
    where: {
      OR: [
        { buyerEmail: email },
        { quote: { inquiry: { email } } },
      ],
    },
    include: {
      items: true,
      quote: { include: { inquiry: { select: { name: true, email: true } } } },
    },
    orderBy: { createdAt: "desc" },
  });

  return orders.map((o) => ({
    ...o,
    total: Number(o.total),
    items: o.items.map((i) => ({ ...i, unitPriceAtPurchase: Number(i.unitPriceAtPurchase), subtotal: Number(i.subtotal) })),
  }));
}

export async function getBuyerQuotes(email: string) {
  const quotes = await prisma.quote.findMany({
    where: {
      inquiry: { email },
      status: { not: "DRAFT" },
    },
    include: {
      inquiry: { select: { name: true, email: true } },
      items: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return quotes.map((q) => ({
    ...q,
    total: Number(q.total),
    items: q.items.map((i) => ({ ...i, unitPrice: Number(i.unitPrice), subtotal: Number(i.subtotal) })),
  }));
}

export async function getBuyerProfile(email: string) {
  return prisma.user.findUnique({ where: { email } });
}
