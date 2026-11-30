"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Suspense } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { Activity as ActivityIcon, Gift as GiftIcon, Send as SendIcon } from "lucide-react";

type PageName = "send" | "claim" | "activity";

const navItems = [
  { name: "send" as const, label: "Send", icon: <SendIcon size={18} /> },
  { name: "claim" as const, label: "Claim", icon: <GiftIcon size={18} /> },
  { name: "activity" as const, label: "Activity", icon: <ActivityIcon size={18} /> },
];

function shortAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export default function Navbar() {
  return (
    <>
      <header className="navbar">
        <NavbarContents />
      </header>
      <Suspense fallback={null}>
        <RouteNavigation />
      </Suspense>
    </>
  );
}

function NavbarContents() {
  const router = useRouter();
  const { ready, authenticated, login, logout, user } = usePrivy();
  const address = user?.wallet?.address ?? "";

  return (
    <>
      <button className="brand" onClick={() => router.push("/send")}>
        <Image src="/assets/wif-gift-logo.png" alt="" width={38} height={38} />
        <span>WIF Gift</span>
      </button>
      <Suspense fallback={null}>
        <RouteNavigation variant="desktop" />
      </Suspense>
      {authenticated && address ? (
        <div className="wallet-actions">
          <span className="wallet-address" title={address}>{shortAddress(address)}</span>
          <button type="button" className="button-dark connect-button" style={{ cursor: "pointer" }} onClick={() => logout()}>
            Disconnect
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="button-dark connect-button"
          style={{ cursor: "pointer" }}
          onClick={() => login({ loginMethods: ["wallet"] })}
          disabled={!ready}
        >
          {ready ? "Connect wallet" : "Loading"}
        </button>
      )}
    </>
  );
}

function RouteNavigation({ variant }: { variant?: "desktop" }) {
  const router = useRouter();
  const pathname = usePathname();
  const active: PageName = pathname.startsWith("/activity")
    ? "activity"
    : pathname.startsWith("/claim")
      ? "claim"
      : "send";

  if (variant === "desktop") {
    return (
      <nav className="desktop-nav" role="tablist" aria-label="Sections">
        {navItems.map((item) => (
          <button
            role="tab"
            aria-selected={active === item.name}
            className={active === item.name ? "active" : ""}
            key={item.name}
            onClick={() => router.push(`/${item.name}`)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    );
  }

  return (
    <nav className="mobile-nav" aria-label="Sections">
      {navItems.map((item) => (
        <button
          className={active === item.name ? "active" : ""}
          key={item.name}
          onClick={() => router.push(`/${item.name}`)}
        >
          <span>{item.icon}</span>
          <small>{item.label}</small>
        </button>
      ))}
    </nav>
  );
}
