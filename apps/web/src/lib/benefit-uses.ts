import "server-only";

import { createClient } from "@/lib/supabase/server";

/**
 * Whether the member has no uses of this benefit left in the current
 * membership. Counts from the same membership as create_redemption_attempt.
 * If the query fails, the API still refuses a use over the limit.
 */
export async function isBenefitUsedUp(
  memberId: string,
  benefitId: string,
  limit: number,
) {
  const supabase = await createClient();
  const now = new Date().toISOString();
  const { data } = await supabase
    .from("memberships")
    .select("redemptions(id)")
    .eq("profile_id", memberId)
    .eq("status", "active")
    .lte("starts_at", now)
    .gt("ends_at", now)
    .eq("redemptions.benefit_id", benefitId)
    .eq("redemptions.status", "redeemed")
    .order("ends_at", { ascending: false })
    .limit(1)
    .returns<{ redemptions: { id: string }[] }[]>();
  return (data?.[0]?.redemptions.length ?? 0) >= limit;
}
