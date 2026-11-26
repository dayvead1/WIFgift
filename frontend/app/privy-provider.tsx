"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import type { ReactNode } from "react";

const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;

export function PrivyAuthProvider({ children }: { children: ReactNode }) {
  if (!appId) {
    throw new Error("NEXT_PUBLIC_PRIVY_APP_ID is not configured.");
  }

  return <PrivyProvider appId={appId}>{children}</PrivyProvider>;
}
