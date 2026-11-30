import ClaimPage from "../page";

export const instant = false;

export default async function ClaimGiftPage({
  params,
}: {
  params: Promise<{ giftId: string }>;
}) {
  const { giftId } = await params;
  return <ClaimPage initialGiftId={giftId} />;
}
