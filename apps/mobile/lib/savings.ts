export type Redemption = {
  id: string;
  benefitTitle: string;
  businessName: string;
  businessSlug: string;
  redeemedAt: string;
  hasReview: boolean;
  financial: { discountAmount: number } | null;
};

// Sum in cents to avoid floating point leftovers.
export function totalSaved(items: Redemption[]) {
  return (
    items.reduce(
      (sum, item) =>
        sum + Math.round((item.financial?.discountAmount ?? 0) * 100),
      0,
    ) / 100
  );
}

// Keeps the order of the list, which the API returns newest first.
export function groupByMonth(items: Redemption[]) {
  const months = new Map<string, Redemption[]>();
  for (const item of items) {
    const name = new Date(item.redeemedAt).toLocaleDateString("pt-PT", {
      month: "long",
      year: "numeric",
    });
    const month = name.charAt(0).toUpperCase() + name.slice(1);
    months.set(month, [...(months.get(month) ?? []), item]);
  }
  return [...months];
}
