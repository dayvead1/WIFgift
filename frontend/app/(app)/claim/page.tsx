"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";
import { CheckCircle2 } from "lucide-react";
import { claimGift, friendlyError, loadGift } from "../../web3";
import { displayWif, type Gift } from "../../../lib/gift";

export default function ClaimPage({ initialGiftId = "" }: { initialGiftId?: string }) {
  const router = useRouter();
  const { authenticated, login, user } = usePrivy();
  const address = user?.wallet?.address ?? "";
  const [linkValue, setLinkValue] = useState(initialGiftId ? `/claim/${initialGiftId}` : "");
  const [gift, setGift] = useState<Gift | null>(null);
  const [currentGiftId, setCurrentGiftId] = useState(initialGiftId);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!initialGiftId) return;
    loadGift(initialGiftId)
      .then((gift) => setGift(gift))
      .catch((reason) => setError(friendlyError(reason, "Gift could not be loaded.")));
  }, [initialGiftId]);

  async function loadLink() {
    const match = linkValue.match(/(?:\/claim\/|\/g\/|^)([A-Za-z0-9]{1,64})$/);
    if (!match) {
      setError("Paste a valid WIF Gift link.");
      return;
    }

    const giftId = match[1];
    setCurrentGiftId(giftId);
    setError("");
    try {
      setGift(await loadGift(giftId));
    } catch (reason) {
      setError(friendlyError(reason, "Gift could not be loaded."));
    }
  }

  async function claimCurrent() {
    if (!authenticated || !address) {
      login({ loginMethods: ["wallet"] });
      return;
    }
    if (!gift) return;

    try {
      setBusy(true);
      setError("");
      setGift(await claimGift(currentGiftId));
    } catch (reason) {
      setError(friendlyError(reason, "Claim failed."));
    } finally {
      setBusy(false);
    }
  }

  if (gift?.status === "CLAIMED") {
    return (
      <article className="confirmation-card">
        <div className="success-icon"><CheckCircle2 size={56} strokeWidth={3} /></div>
        <strong className="confirmation-amount">{displayWif(gift.amount)}</strong>
        <p className="confirmation-copy">Gift claimed successfully! Gift someone else and continue the cycle.</p>
        <button className="button button-primary" onClick={() => router.push("/send")}>Send a gift</button>
      </article>
    );
  }

  return (
    <section>
      <div className="claim-heading">
        <h1>Got a link?</h1>
        <p>Paste it to claim. No account needed.</p>
      </div>
      <article className="claim-card">
        <label htmlFor="claim-link">Gift link</label>
        <input
          id="claim-link"
          value={linkValue}
          onChange={(event) => setLinkValue(event.target.value)}
          placeholder="wifgift.app/g/7Kq2x9"
        />
        {error && <div className="notice error">{error}</div>}
        {gift && (
          <div className="claim-gift-preview">
            <p className="eyebrow">A gift for you</p>
            <strong className="claim-amount">{displayWif(gift.amount)}</strong>
            <p className="muted">Status: {gift.status}</p>
          </div>
        )}
        <button
          className="button button-primary full-width"
          onClick={gift ? claimCurrent : loadLink}
          disabled={busy || (gift?.status !== undefined && gift.status !== "FUNDED")}
        >
          {busy
            ? "Confirm in your wallet..."
            : !address
              ? "Connect wallet to claim"
              : gift
                ? "Claim gift"
                : "Load gift"}
        </button>
      </article>
    </section>
  );
}
