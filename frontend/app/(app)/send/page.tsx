"use client";

import { useState } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { createAndFundGift, friendlyError } from "../../web3";
import GiftConfirmation from "../../../components/gift-confirmation";
import type { Gift } from "../../../lib/gift";

export default function SendPage() {
  const { authenticated, login, user } = usePrivy();
  const address = user?.wallet?.address ?? "";
  const [amount, setAmount] = useState("0.00");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [createdGift, setCreatedGift] = useState<Gift | null>(null);
  const [fundingHash, setFundingHash] = useState("");
  const [daysLeft, setDaysLeft] = useState(7);

  async function sendGift() {
    setError("");
    if (!authenticated || !address) {
      login({ loginMethods: ["wallet"] });
      return;
    }
    if (!/^\d+(\.\d{0,18})?$/.test(amount) || Number(amount) <= 0) {
      setError("Enter an amount above 0.");
      return;
    }

    try {
      setBusy(true);
      const result = await createAndFundGift(address as `0x${string}`, amount);
      const url = `${window.location.origin}/claim/${result.gift.giftId}`;
      setCreatedGift(result.gift);
      setFundingHash(result.fundingHash);
      setDaysLeft(Math.max(0, Math.ceil((new Date(result.gift.expiresAt).getTime() - Date.now()) / 86400000)));
      setShareUrl(url);
    } catch (reason) {
      setError(friendlyError(reason, "Gift creation failed."));
    } finally {
      setBusy(false);
    }
  }

  function createAnother() {
    setShareUrl("");
    setCreatedGift(null);
    setFundingHash("");
    setDaysLeft(7);
    setError("");
    setAmount("0.00");
  }

  if (createdGift && shareUrl) {
    return (
      <GiftConfirmation
        gift={createdGift}
        shareUrl={shareUrl}
        fundingHash={fundingHash}
        daysLeft={daysLeft}
        onCreateAnother={createAnother}
      />
    );
  }

  return (
    <div className="send-layout">
      <p className="send-eyebrow">You’re sending</p>
      <div className="amount-input">
        <label className="sr-only" htmlFor="amount">Amount in WIF</label>
        <input
          id="amount"
          value={amount}
          placeholder="0.00"
          onFocus={() => {
            if (amount === "0.00") setAmount("");
          }}
          onChange={(event) => setAmount(event.target.value)}
          type="text"
          inputMode="decimal"
          autoComplete="off"
        />
        <span>WIF</span>
      </div>
      <p className="send-balance">Create a gift from your wallet balance</p>
      <div className="quick-amounts">
        {[10, 50, 100, 500].map((value) => (
          <button key={value} onClick={() => setAmount(String(value))}>{value}</button>
        ))}
      </div>
      <div className="send-details">
        <div>
          <label htmlFor="message">Message (optional)</label>
          <input id="message" maxLength={120} placeholder="Say something nice" disabled />
        </div>
        <div>
          <label htmlFor="expiry">Expires</label>
          <select id="expiry" defaultValue="7 days" disabled><option>7 days</option></select>
        </div>
      </div>
      {error && <div className="notice error" role="alert">{error}</div>}
      {busy && <div className="notice" role="status">Two wallet prompts: approve, then fund. Keep this page open.</div>}
      <button className="button button-primary full-width" onClick={sendGift} disabled={busy}>
        {busy ? "Waiting for wallet..." : "Create gift link"}
      </button>
      <p className="send-footnote">Two wallet prompts: approve, then fund. Network fee is shown by your wallet.</p>
    </div>
  );
}
