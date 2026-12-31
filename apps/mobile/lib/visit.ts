import { ApiError, apiFetch } from "./api";

// 409 means it was already saved, here or on the website.
async function post(path: string, body: object) {
  try {
    await apiFetch(path, { method: "POST", body: JSON.stringify(body) });
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 409)) throw error;
  }
}

export function saveSavings(id: string, total: number, discount: number) {
  return post(`/api/me/redemptions/${id}/financials`, {
    total_bill_amount: total,
    discount_amount: discount,
  });
}

export function sendReview(id: string, rating: number, comment: string) {
  return post(`/api/me/redemptions/${id}/review`, {
    rating,
    comment: comment.trim() || undefined,
  });
}
