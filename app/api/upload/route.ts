/**
 * Image upload API — generates a presigned URL for direct client-side upload to R2.
 *
 * Flow:
 *   1. Client POSTs { contentType, size } to this endpoint
 *   2. Server validates MIME type and file size, generates a UUID key
 *   3. Returns { uploadUrl, key } — client uploads directly to R2 (no proxying)
 *   4. Client saves the key; public URL is constructed as R2_PUBLIC_URL/key
 *
 * Real implementation uses @aws-sdk/s3-request-presigner with PutObjectCommand.
 * Excluded from demo — returns mock response.
 */

import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { contentType, size } = await req.json();

  if (!ALLOWED_TYPES.includes(contentType)) {
    return NextResponse.json({ error: "Invalid file type" }, { status: 400 });
  }
  if (size > MAX_SIZE) {
    return NextResponse.json({ error: "File too large (max 5MB)" }, { status: 400 });
  }

  // In production: generate presigned URL via @aws-sdk/s3-request-presigner
  // Returning mock response in this demo
  return NextResponse.json({
    uploadUrl: "https://example.r2.dev/upload/mock-key",
    key: "products/mock-key.jpg",
  });
}
