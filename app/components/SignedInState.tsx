"use client";

import { SignOutButton } from "@clerk/nextjs";
import Link from "next/link";

export default function SignedInState({ redirectUrl }: { redirectUrl: string }) {
  return (
    <div style={{ textAlign: "center", maxWidth: 360 }}>
      <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#999", marginBottom: 10 }}>Buyer account</p>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 400, color: "#1a1a1a", marginBottom: 16 }}>
        You&apos;re signed in
      </h1>
      <p style={{ fontSize: 13, color: "#666", marginBottom: 28, lineHeight: 1.7 }}>
        You already have an active session. Sign out to use a different account.
      </p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <Link href="/" style={{ padding: "10px 24px", background: "#1a1a1a", color: "#fff", fontSize: 11, letterSpacing: 1.2, textTransform: "uppercase", textDecoration: "none", display: "inline-block" }}>
          Go to homepage
        </Link>
        <SignOutButton redirectUrl={redirectUrl} />
      </div>
    </div>
  );
}
