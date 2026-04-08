# Admin Panel

The admin panel implementation is excluded from this public demo.

## What it includes (in the production system)

**Catalog management** (`/catalog`)
- Create, edit, and delete products with images, description, category, and spec fields
- Manage variants per product (title, SKU, price, MOQ, active status)
- Image upload via presigned R2 URL — client uploads directly to storage, no server proxying

**Inquiry management** (`/inquiries`)
- Inbox view with status filter: NEW / QUOTED / CLOSED
- Structured or free-text inquiry detail view
- Status transitions: mark as spam, re-open, close
- One-click navigation to the quote builder

**Quote builder** (`/inquiries/[id]/quote`)
- Create custom line items (product, variant, quantity, unit price)
- Auto-calculated subtotals and total
- Set validity period (days), shipping cost, notes to buyer
- Save as draft or dispatch — dispatching sends the buyer a tokenized email link

**Order management** (`/orders`)
- Order list filtered by fulfillment status (UNFULFILLED / SHIPPED / DELIVERED)
- Manual payment confirmation (marks PAYMENT_CLAIMED → PAID, triggers buyer email)
- Add tracking carrier and number (triggers shipped notification email)

**Site settings** (`/settings`)
- Upload and update hero image and category feature images stored in R2

## Access control

All admin routes are protected by:
1. Clerk authentication (`currentUser()`)
2. Email whitelist check against `ADMIN_EMAIL` environment variable

Non-admins are redirected to the storefront homepage.
