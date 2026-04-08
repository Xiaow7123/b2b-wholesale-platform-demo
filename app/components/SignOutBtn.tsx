"use client";

import { SignOutButton } from "@clerk/nextjs";

export default function SignOutBtn({ redirectUrl }: { redirectUrl: string }) {
  return (
    <SignOutButton redirectUrl={redirectUrl}>
      <button style={{ padding: "9px 20px", fontSize: 11, letterSpacing: 1.2, textTransform: "uppercase", background: "transparent", color: "#666", border: "0.5px solid #ccc", cursor: "pointer", fontFamily: "inherit", borderRadius: 2 }}>
        Sign out
      </button>
    </SignOutButton>
  );
}
