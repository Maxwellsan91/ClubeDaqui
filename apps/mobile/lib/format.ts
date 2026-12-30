// Show cents only when there are any, so 59,90 € is not rounded to 60 €.
// The no-break space keeps the symbol next to the number.
export function euros(value: number) {
  return `${value.toFixed(Number.isInteger(value) ? 0 : 2).replace(".", ",")}\u00a0€`;
}

export function shortDate(value: string) {
  return new Date(value).toLocaleDateString("pt-PT", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Accepts "12", "12,5" and "12.50"; returns undefined for anything else.
export function parseAmount(value: string) {
  const text = value.trim().replace(",", ".");
  return /^\d+(\.\d{1,2})?$/.test(text) ? Number(text) : undefined;
}
