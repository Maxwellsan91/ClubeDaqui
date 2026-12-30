export type Place = {
  slug: string;
  category?: string;
  imageUrl?: string | null;
};

// The same illustrative photos as the website, until partners send their own.
// Wherever they appear, say that the image is illustrative.
const table = "1414235077428-338989a2e8c0";
const dish = "1515003197210-e0cd71810b5f";
const room = "1552566626-52f8b828add9";
const wine = "1510812431401-41d2bd2722f3";
const byPartner: Record<string, string> = {
  "a-tasca-do-bronze": table,
  "a-adega": room,
  "adega-novo-conceito": wine,
};
const byCategory: Record<string, string[]> = {
  Comer: [dish, table, room],
  Dormir: ["1566073771259-6a8506099945"],
  Lazer: ["1530789253388-582c481c54b0"],
};

export function placeImage(place: Place, width: number) {
  if (place.imageUrl) return place.imageUrl;
  const options = byCategory[place.category ?? ""] ?? byCategory.Comer;
  // Vary neighbours while keeping each partner's image the same everywhere.
  const sum = [...place.slug].reduce(
    (total, letter) => total + letter.charCodeAt(0),
    0,
  );
  const photo = byPartner[place.slug] ?? options[sum % options.length];
  return `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=${width}&q=75`;
}
