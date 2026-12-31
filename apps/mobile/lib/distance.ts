export type Point = { latitude: number; longitude: number };

// Not every partner has a location yet.
type MaybeLocated = { latitude?: number | null; longitude?: number | null };

export function hasLocation<T extends MaybeLocated>(
  place: T,
): place is T & Point {
  return (
    typeof place.latitude === "number" && typeof place.longitude === "number"
  );
}

const radians = Math.PI / 180;

// Straight line between two points, in kilometres.
export function distance(from: Point, to: Point) {
  const a =
    Math.sin(((to.latitude - from.latitude) * radians) / 2) ** 2 +
    Math.cos(from.latitude * radians) *
      Math.cos(to.latitude * radians) *
      Math.sin(((to.longitude - from.longitude) * radians) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

export function formatDistance(km: number) {
  if (km < 1) return `${Math.max(10, Math.round(km * 100) * 10)} m`;
  return `${km < 10 ? km.toFixed(1).replace(".", ",") : Math.round(km)} km`;
}
