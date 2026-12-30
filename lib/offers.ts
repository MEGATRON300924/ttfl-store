export type OfferState = "PENDING" | "COUNTERED" | "ACCEPTED" | "DECLINED" | "CANCELLED" | "EXPIRED" | "PAYMENT_STARTED" | "PAID";

export type ApiOffer = {
  id: string; productId: string; productName: string; productSlug: string; variantKey: string | null; variantLabel: string | null;
  quantity: number; deliveryFee: number | null; listPrice: number; offerPrice: number; sellerCounterPrice: number | null;
  buyerCounterPrice: number | null; agreedPrice: number | null; state: OfferState; expiresAt: string; createdAt: string;
};

export const OFFER_STATE_LABELS: Record<OfferState, string> = {
  PENDING: "Waiting for seller", COUNTERED: "Seller countered", ACCEPTED: "Accepted", DECLINED: "Declined",
  CANCELLED: "Withdrawn", EXPIRED: "Expired", PAYMENT_STARTED: "Payment not finished", PAID: "Paid",
};

export function hoursLeft(expiresAt: string) {
  const hours = Math.ceil((new Date(expiresAt).getTime() - Date.now()) / 3_600_000);
  return hours <= 1 ? "less than an hour left" : `${hours} hours left`;
}
