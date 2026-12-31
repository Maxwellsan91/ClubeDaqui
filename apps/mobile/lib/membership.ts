export type Summary = {
  fullName?: string | null;
  subscriptionStatus: string;
  validUntil?: string | null;
  usedBenefits: number;
  availableBenefits: number;
  subscriptionPrice?: number | null;
};

// What a new membership costs. The API charges the same amount.
export const membershipPrice = 59;

export function membership({ subscriptionStatus, validUntil }: Summary) {
  const daysLeft = validUntil
    ? Math.ceil((new Date(validUntil).getTime() - Date.now()) / 86_400_000)
    : undefined;
  return {
    active:
      subscriptionStatus === "active" &&
      (daysLeft === undefined || daysLeft > 0),
    daysLeft,
  };
}
