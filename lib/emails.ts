/**
 * Transactional email service (Resend)
 *
 * Sends branded HTML emails at each stage of the B2B workflow.
 * Full implementation excluded from this demo.
 *
 * Triggers:
 *   1. Inquiry submitted  → buyer confirmation + admin notification
 *   2. Quote dispatched   → buyer receives quote link
 *   3. Payment claimed    → admin notified to verify
 *   4. Payment confirmed  → buyer notified with order link
 *   5. Order shipped      → buyer notified with tracking info
 *   6. Cart order placed  → admin notified
 */

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { resend } from "@/lib/resend";

export async function sendInquiryConfirmedEmail(_params: {
  to: string;
  buyerName: string;
}): Promise<void> {
  // Sends confirmation to buyer on inquiry submission
}

export async function sendNewInquiryAdminEmail(_params: {
  inquiryId: string;
  buyerName: string;
  buyerEmail: string;
  company: string | null;
  country: string;
  preview: string;
}): Promise<void> {
  // Sends new inquiry notification to admin
}

export async function sendNewCartOrderAdminEmail(_params: {
  orderNumber: string;
  buyerName: string;
  buyerEmail: string;
  total: number;
  orderToken: string;
}): Promise<void> {
  // Sends cart order notification to admin
}

export async function sendQuoteEmail(_params: {
  to: string;
  buyerName: string;
  quoteNumber: string;
  quoteToken: string;
  total: number;
  expiresAt: Date | null;
}): Promise<void> {
  // Sends quote link to buyer when admin dispatches a quote
}

export async function sendPaymentClaimedEmail(_params: {
  orderNumber: string;
  buyerName: string;
  company: string | null;
  total: number;
  items: { productName: string; variantTitle: string | null; qty: number; unitPrice: number; subtotal: number }[];
}): Promise<void> {
  // Notifies admin that buyer has claimed payment — admin must verify in PayPal
}

export async function sendPaymentConfirmedEmail(_params: {
  to: string;
  buyerName: string;
  orderNumber: string;
  orderToken: string;
  total: number;
  items: { productName: string; variantTitle: string | null; qty: number; unitPrice: number; subtotal: number }[];
}): Promise<void> {
  // Notifies buyer that payment has been confirmed
}

export async function sendOrderShippedEmail(_params: {
  to: string;
  buyerName: string;
  orderNumber: string;
  orderToken: string;
  trackingCarrier: string;
  trackingNumber: string;
}): Promise<void> {
  // Notifies buyer with tracking info when order is marked shipped
}
