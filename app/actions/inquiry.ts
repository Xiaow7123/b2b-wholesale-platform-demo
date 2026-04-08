"use server";

import { prisma } from "@/lib/prisma";
import { MessageMode, InquiryStatus } from "@/app/generated/prisma/client";
// Email notifications sent on inquiry submission — implementation excluded from demo
// import { sendInquiryConfirmedEmail, sendNewInquiryAdminEmail } from "@/lib/emails";

export async function createInquiry(formData: FormData) {
  const messageMode = formData.get("messageMode") as string;
  const email = formData.get("email") as string;
  const name = formData.get("name") as string;

  // Silent upsert User
  const user = await prisma.user.upsert({
    where: { email },
    update: {
      name: name ?? undefined,
      company: (formData.get("company") as string) ?? undefined,
      phone: (formData.get("phone") as string) ?? undefined,
      country: (formData.get("country") as string) ?? undefined,
      stateProvince: (formData.get("stateProvince") as string) ?? undefined,
    },
    create: {
      email,
      name,
      company: (formData.get("company") as string) ?? undefined,
      phone: (formData.get("phone") as string) ?? undefined,
      country: (formData.get("country") as string) ?? undefined,
      stateProvince: (formData.get("stateProvince") as string) ?? undefined,
    },
  });

  // Parse items if LIST mode
  const itemsRaw = formData.get("items");
  const items =
    messageMode === "LIST" && itemsRaw
      ? (JSON.parse(itemsRaw as string) as {
          description: string;
          quantity?: number;
          unit?: string;
        }[])
      : [];

  // Create Inquiry
  const inquiry = await prisma.inquiry.create({
    data: {
      userId: user.id,
      name,
      email,
      company: (formData.get("company") as string) ?? undefined,
      phone: (formData.get("phone") as string) ?? undefined,
      country: formData.get("country") as string,
      stateProvince: formData.get("stateProvince") as string,
      messageMode: messageMode === "LIST" ? MessageMode.LIST : MessageMode.FREE,
      freeText:
        messageMode === "FREE"
          ? (formData.get("freeText") as string)
          : undefined,
      notes: (formData.get("notes") as string) ?? undefined,
      items: {
        create: items.map((item, i) => ({
          description: item.description,
          quantity: item.quantity ?? undefined,
          unit: item.unit ?? undefined,
          sortOrder: i,
        })),
      },
    },
  });

  // In production: send confirmation email to buyer + notification to admin
  // await Promise.all([
  //   sendInquiryConfirmedEmail({ to: email, buyerName: name }),
  //   sendNewInquiryAdminEmail({ inquiryId: inquiry.id, buyerName: name, ... }),
  // ]);

  return { success: true, inquiryId: inquiry.id };
}

// ─── Admin actions ─────────────────────────────────────────────────────────────

export async function getInquiry(status?: string) {
  const where =
    status === "closed"
      ? { status: { in: [InquiryStatus.ACCEPTED, InquiryStatus.REJECTED, InquiryStatus.SPAM] } }
      : status && status !== "all"
      ? { status: status.toUpperCase() as InquiryStatus }
      : {};

  const inquiries = await prisma.inquiry.findMany({
    where,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      company: true,
      country: true,
      status: true,
      messageMode: true,
      freeText: true,
      createdAt: true,
      items: {
        orderBy: { sortOrder: "asc" },
        select: { description: true, quantity: true, unit: true },
        take: 1,
      },
    },
  });

  return inquiries;
}

export async function getInquiryById(id: string) {
  return prisma.inquiry.findUnique({
    where: { id },
    include: {
      items: { orderBy: { sortOrder: "asc" } },
      user: { select: { id: true, email: true, name: true, company: true } },
    },
  });
}

export async function getInquiryCounts() {
  const [all, newCount, quoted, closed] = await Promise.all([
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { status: InquiryStatus.NEW } }),
    prisma.inquiry.count({ where: { status: InquiryStatus.QUOTED } }),
    prisma.inquiry.count({
      where: {
        status: { in: [InquiryStatus.ACCEPTED, InquiryStatus.REJECTED, InquiryStatus.SPAM] },
      },
    }),
  ]);

  return { all, new: newCount, quoted, closed };
}

export async function updateInquiryStatus(id: string, status: string) {
  await prisma.inquiry.update({
    where: { id },
    data: { status: status as InquiryStatus },
  });
}
