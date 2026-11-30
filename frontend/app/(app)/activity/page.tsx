"use client";

import { useEffect, useState } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { Gift as GiftIcon } from "lucide-react";
import { friendlyError, loadActivity, refundGift } from "../../web3";
import { displayWif, type Gift } from "../../../lib/gift";

export default function ActivityPage() {
  const { user } = usePrivy();
  const address = user?.wallet?.address ?? "";
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!address) return;
    loadActivity(address as `0x${string}`)
      .then(setGifts)
      .catch((reason) => setError(friendlyError(reason, "Activity could not be loaded.")));
  }, [address]);

  async function refund(giftId: string) {
    try {
      setBusy(true);
      await refundGift(giftId);
      setGifts(await loadActivity(address as `0x${string}`));
    } catch (reason) {
      setError(friendlyError(reason, "Refund failed."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <div className="activity-heading">
        <h1>Your gifts</h1>
      </div>
      <article className="card activity-card">
        {error && <div className="notice error">{error}</div>}
        {!error && !address && (
          <p className="muted" style={{ textAlign: "center" }}>Connect a wallet to see your gifts.</p>
        )}
        {gifts.map((gift) => {
          const expired =
            gift.expiresAt &&
            new Date(gift.expiresAt) < new Date() &&
            gift.status === "FUNDED";
          return (
            <div className="activity-row" key={gift.giftCode}>
              <div className="activity-icon"><GiftIcon size={20} /></div>
              <div>
                <strong>{displayWif(gift.amount)}</strong>
                <p>
                  #{gift.giftCode?.slice(0, 7)} ·{" "}
                  {gift.createdAt ? new Date(gift.createdAt).toLocaleDateString() : ""}
                </p>
              </div>
              {expired ? (
                <button
                  className="small-action"
                  onClick={() => gift.giftCode && refund(gift.giftCode)}
                  disabled={busy}
                >
                  Refund
                </button>
              ) : (
                <span className={`status ${gift.status.toLowerCase()}`}>{gift.status}</span>
              )}
            </div>
          );
        })}
      </article>
    </section>
  );
}
