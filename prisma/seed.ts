import { PrismaClient, MessageMode, InquiryStatus } from "../app/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  // clear existing data
  await prisma.inquiryItem.deleteMany();
  await prisma.inquiry.deleteMany();
  await prisma.user.deleteMany();

  // User 1
  const jane = await prisma.user.create({
    data: {
      email: "jane@acmeboutique.com",
      name: "Jane Smith",
      company: "Acme Boutique",
      country: "United States",
      stateProvince: "California",
    },
  });

  // User 2
  const lena = await prisma.user.create({
    data: {
      email: "lena@kristall.de",
      name: "Lena Müller",
      company: "Kristall & Co",
      country: "Germany",
      stateProvince: "Bavaria",
    },
  });

  // User 3
  const yuki = await prisma.user.create({
    data: {
      email: "yuki@hikari.jp",
      name: "Yuki Tanaka",
      company: "Hikari Store",
      country: "Japan",
      stateProvince: "Tokyo",
    },
  });

  // Inquiry 1 — NEW, LIST mode
  await prisma.inquiry.create({
    data: {
      userId: jane.id,
      name: jane.name!,
      email: jane.email,
      company: jane.company,
      country: jane.country!,
      stateProvince: jane.stateProvince!,
      messageMode: MessageMode.LIST,
      notes: "Looking for retail-ready packaging. Need delivery before end of April.",
      status: InquiryStatus.NEW,
      items: {
        create: [
          { description: "Rose quartz pendant, small, gold chain", quantity: 50, unit: "pcs", sortOrder: 0 },
          { description: "Amethyst stacking bracelet, medium", quantity: 30, unit: "pcs", sortOrder: 1 },
        ],
      },
    },
  });

  // Inquiry 2 — NEW, FREE mode
  await prisma.inquiry.create({
    data: {
      userId: lena.id,
      name: lena.name!,
      email: lena.email,
      company: lena.company,
      country: lena.country!,
      stateProvince: lena.stateProvince!,
      messageMode: MessageMode.FREE,
      freeText: "Interested in amethyst clusters and labradorite slabs, around 20 pcs each. Prefer natural rough specimens.",
      status: InquiryStatus.NEW,
    },
  });

  // Inquiry 3 — QUOTED
  await prisma.inquiry.create({
    data: {
      userId: yuki.id,
      name: yuki.name!,
      email: yuki.email,
      company: yuki.company,
      country: yuki.country!,
      stateProvince: yuki.stateProvince!,
      messageMode: MessageMode.LIST,
      notes: "DHL Express preferred.",
      status: InquiryStatus.QUOTED,
      items: {
        create: [
          { description: "Clear quartz point, small", quantity: 60, unit: "pcs", sortOrder: 0 },
          { description: "Rose quartz tumbled, small", quantity: 40, unit: "pcs", sortOrder: 1 },
        ],
      },
    },
  });

  console.log("✅ Seed complete");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });