export const announcementFields =
  "id,title,body,is_active,published_at,businesses(id,slug,name)";

type Business = { id: string; slug: string; name: string };
type Row = {
  id: string;
  title: string;
  body: string;
  is_active: boolean;
  published_at: string;
  // The client types a relation as a list, but this one returns one or none.
  businesses: Business | Business[] | null;
};

export function toAnnouncement(row: Row) {
  const business = Array.isArray(row.businesses)
    ? row.businesses[0]
    : row.businesses;
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    isActive: row.is_active,
    publishedAt: row.published_at,
    business: business ?? null,
  };
}
