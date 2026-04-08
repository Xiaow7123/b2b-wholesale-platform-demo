"use server";

/**
 * Quote management — server actions
 *
 * Manages the wholesale quote lifecycle:
 *   DRAFT → SENT → ACCEPTED / REJECTED / EXPIRED
 *
 * Admin-facing actions (create, save, send) and the token-based acceptance
 * flow are excluded from this demo. See prisma/schema.prisma for the full
 * Quote and QuoteItem models.
 */

export type QuoteItemInput = {
  productName: string;
  variantTitle?: string;
  qty: number;
  unitPrice: number;
};

export type SaveQuoteInput = {
  items: QuoteItemInput[];
  validDays: number;
  shipping: string;
  noteTobuyer?: string;
  internalNote?: string;
};

export type QuoteStatus = "DRAFT" | "SENT" | "ACCEPTED" | "REJECTED" | "EXPIRED";

/**
 * Public — fetches a quote by UUID token for the buyer-facing /q/[token] page.
 * Checks expiry: if status is SENT and expiresAt has passed, transitions to EXPIRED.
 */
export async function getQuoteByToken(_token: string) {
  return { success: false as const, error: "Not implemented in demo" };
}

/** Admin — creates a new DRAFT quote for an inquiry (or returns existing draft). */
export async function createQuote(_inquiryId: string) {
  return { success: false as const, error: "Not implemented in demo" };
}

/** Admin — replaces all line items and saves quote metadata. Status stays DRAFT. */
export async function saveQuoteDraft(_quoteId: string, _data: SaveQuoteInput) {
  return { success: false as const, error: "Not implemented in demo" };
}

/** Admin — transitions DRAFT → SENT, sets expiresAt, updates inquiry status to QUOTED, sends email. */
export async function sendQuote(_quoteId: string) {
  return { success: false as const, error: "Not implemented in demo" };
}

/** Buyer — transitions SENT → ACCEPTED and saves shipping address collected on the quote page. */
export async function acceptQuote(_token: string, _shipping: {
  shippingName: string;
  shippingLine1: string;
  shippingLine2?: string;
  shippingCity: string;
  shippingState: string;
  shippingZip: string;
  shippingCountry: string;
}) {
  return { success: false as const, error: "Not implemented in demo" };
}

/** Buyer — transitions SENT → REJECTED. */
export async function rejectQuote(_token: string, _reason?: string) {
  return { success: false as const, error: "Not implemented in demo" };
}
