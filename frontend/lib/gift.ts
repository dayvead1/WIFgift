import { formatUnits } from "viem";

export type Gift = {
  giftCode?: string;
  giftId?: string;
  amount: string;
  status: string;
  expiresAt?: string;
  createdAt?: string;
};

export function displayWif(amount: string) {
  return `${formatUnits(BigInt(amount), 18)} WIF`;
}
