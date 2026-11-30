"use client";

import { useState } from "react";
import { Check, CheckCircle2, Copy } from "lucide-react";
import { explorerUrl } from "../app/web3";
import { displayWif, type Gift } from "../lib/gift";

export default function GiftConfirmation({
  gift,
  shareUrl,
  fundingHash,
  daysLeft,
  onCreateAnother,
}: {
  gift: Gift;
  shareUrl: string;
  fundingHash: string;
  daysLeft: number;
  onCreateAnother: () => void;
}) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
  }

  async function shareGift() {
    if (navigator.share) await navigator.share({ title: "A WIF gift for you", url: shareUrl });
    else await copyLink();
  }

  const explorerLink = explorerUrl ? `${explorerUrl}/tx/${fundingHash}` : "";

  return (
    <article className="confirmation-card">
      <div className="success-icon"><CheckCircle2 size={56} strokeWidth={3} /></div>
      <p style={{ margin: 0, color: "var(--success)", fontWeight: 700 }}>Confirmed on-chain</p>
      <strong className="confirmation-amount">{displayWif(gift.amount)}</strong>
      <p className="confirmation-copy">is sealed and ready to share. Expires in {daysLeft} days.</p>
      <div className="confirmation-link">
        <span>{shareUrl.replace(/^https?:\/\//, "")}</span>
        <button onClick={copyLink} aria-label={copied ? "Gift link copied" : "Copy gift link"}>
          {copied ? <Check size={22} /> : <Copy size={22} />}
        </button>
      </div>
      <div className="confirmation-actions">
        <button className="button" onClick={shareGift}>Share</button>
        {explorerLink && <a className="button" href={explorerLink} target="_blank" rel="noreferrer">View on explorer</a>}
      </div>
      <button className="button another-gift" onClick={onCreateAnother}>Create another gift</button>
    </article>
  );
}
