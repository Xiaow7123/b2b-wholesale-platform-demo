# B2B Wholesale Platform — Portfolio Demo

A full-stack B2B wholesale e-commerce platform built for a crystal jewelry brand. Supports inquiry-based wholesale quoting, direct cart checkout, buyer account management, and a full admin operations panel.

**Live production system:** [suzycrystal.com](https://www.suzycrystal.com)

> This is a sanitized demo derived from a private production codebase.
> Sensitive business logic, payment flows, email workflows, and admin operations
> are intentionally excluded. See [What's Excluded](#whats-excluded) for details.

---

## Overview

The platform serves wholesale buyers — boutiques, gift shops, online resellers — who need to browse a catalog, request custom quotes, and place orders. It supports two purchase paths:

**Inquiry → Quote → Order**
Buyer submits a wholesale request → admin builds and sends a custom quote → buyer accepts and pays

**Cart → Checkout → Order**
Buyer adds items directly → completes checkout with shipping info → pays

```
Buyer submits inquiry
       ↓
Admin reviews → builds quote → dispatches
       ↓
Buyer receives tokenized quote link → accepts → provides shipping address
       ↓
Order created → buyer sent payment instructions
       ↓
Admin confirms payment → notifies buyer
       ↓
Admin adds tracking → marks shipped → notifies buyer
```

---

## Key Features

- Product catalog with variant support (size, material, SKU, MOQ, pricing)
- Wholesale inquiry form — structured item list or free-text message
- Token-based quote delivery and acceptance
- Cookie-based shopping cart with server-side price validation at checkout
- Checkout with contact and shipping address collection
- Buyer dashboard — view open quotes and order history
- Admin panel — manage catalog, inquiries, quotes, orders, and site images
- Transactional email notifications at each workflow stage (7 event types)
- Client-side image upload to Cloudflare R2 via presigned URLs
- Responsive layout with mobile and tablet breakpoints

---

## Tech Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Server Actions) |
| Language | TypeScript / React 19 |
| Database | PostgreSQL via [Neon](https://neon.tech) (serverless) |
| ORM | Prisma (with Neon serverless adapter) |
| Auth | [Clerk](https://clerk.com) |
| Styling | Tailwind CSS v4 |
| Email | [Resend](https://resend.com) |
| File Storage | Cloudflare R2 (S3-compatible) |
| Deployment | Vercel |

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                          Browser                            │
│   Public pages  │  Buyer dashboard  │  Admin panel          │
└────────┬────────┴────────┬──────────┴─────────┬─────────────┘
         │                 │                    │
         ▼                 ▼                    ▼
┌─────────────────────────────────────────────────────────────┐
│                  Next.js 16 App Router                      │
│                                                             │
│   Server Components → Server Actions → Prisma Client        │
│   API Routes  (/api/upload — presigned URL generation)      │
└────────┬────────────────────────────┬────────────────────────┘
         │                            │
         ▼                            ▼
┌──────────────────────┐   ┌──────────────────────┐
│   Neon (PostgreSQL)  │   │   Cloudflare R2      │
│   Prisma ORM         │   │   Image storage      │
└──────────────────────┘   └──────────────────────┘

Auth:  Clerk (all protected routes + admin email whitelist)
Email: Resend (7 transactional event types)
```

### Data model relationships

```
Product ──< ProductVariant
Inquiry ──< InquiryItem
Inquiry ──── Quote ──< QuoteItem
Quote   ──── Order ──< OrderItem
User    ──< Inquiry
```

---

## Routes

| Route | Access | Description |
|---|---|---|
| `/` | Public | Homepage |
| `/products` | Public | Product catalog with category filter |
| `/products/[slug]` | Public | Product detail with variant selector |
| `/inquiry/new` | Public | Wholesale inquiry form |
| `/login` / `/register` | Public | Clerk auth pages |
| `/buyer/dashboard` | Auth | Quotes and order history |
| `/buyer/profile` | Auth | Profile management |
| `/cart` | Auth | Shopping cart |
| `/checkout` | Auth | Contact and shipping form |
| `/q/[token]` | Public | Quote review and acceptance |
| `/o/[token]` | Public | Order status page |
| `/pay/[token]` | Public | Quote order payment instructions |
| `/pay/order/[token]` | Public | Cart order payment instructions |
| `/(admin)/catalog` | Admin | Product management |
| `/(admin)/inquiries` | Admin | Inquiry and quote management |
| `/(admin)/orders` | Admin | Order tracking and fulfillment |
| `/(admin)/settings` | Admin | Site image settings |

Admin access is restricted to emails listed in `ADMIN_EMAIL`.

---

## Data Models

See [`prisma/schema.prisma`](prisma/schema.prisma) for the full schema.

Core entities:

| Model | Purpose |
|---|---|
| `Product` / `ProductVariant` | Catalog with pricing, MOQ, specs |
| `Inquiry` / `InquiryItem` | Wholesale requests (list or free-text) |
| `Quote` / `QuoteItem` | Custom quotes built from inquiries |
| `Order` / `OrderItem` | Fulfilled orders (quote-sourced or cart) |
| `User` | Buyer accounts |
| `SiteSetting` | Key-value store for configurable UI content |

---

## What's Included

- Full project folder structure
- Public storefront: homepage, product catalog, product detail, inquiry form
- Auth pages (Clerk)
- Cart (cookie-based, server-validated at checkout)
- Checkout form (contact + shipping address)
- Buyer dashboard structure and data fetching pattern
- All read-only server actions for the product catalog
- Inquiry creation server action (email sending stubbed out)
- Database schema (complete model and enum definitions)
- Seed script with realistic sample data
- Responsive CSS with mobile/tablet breakpoints

## What's Excluded

| Excluded | Reason |
|---|---|
| Admin panel implementation | Proprietary operations workflow |
| Quote builder and dispatch logic | Business-sensitive |
| Payment flow and status transitions | Security-sensitive |
| Email templates and sending logic | Operational workflow details |
| Token-based route implementations (`/q/`, `/o/`, `/pay/`) | Security-relevant |
| Order number generation (DB sequences) | Reveals order volume |
| Rate limiting on inquiry submission | Security implementation detail |

See [`app/(admin)/README.md`](app/(admin)/README.md) for a description of what the admin panel does.

---

## Local Setup

### Prerequisites

- Node.js 18+
- PostgreSQL database — [Neon](https://neon.tech) free tier works
- [Clerk](https://clerk.com) account (free tier)
- [Resend](https://resend.com) account for email (optional for local dev)
- Cloudflare R2 or any S3-compatible bucket for image upload (optional for local dev)

### Install

```bash
npm install
```

### Configure environment

```bash
cp .env.example .env
# Fill in DATABASE_URL, Clerk keys at minimum for local dev
```

### Set up database

```bash
npx prisma generate
npx prisma db push
npx tsx prisma/seed.ts   # optional: load sample inquiries
```

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## License

Shared for portfolio purposes only. Not licensed for reuse or redistribution.
The full production system is proprietary.
