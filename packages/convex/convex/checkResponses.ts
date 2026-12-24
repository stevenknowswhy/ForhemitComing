import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireAdmin } from "./lib/requireAdmin";

// Anonymous metadata from the homepage 2-Minute Check (spec 2026-11-18).
//
// HARD RULE: this table never holds personally identifiable information —
// no name, email, phone, company name, IP-derived identity, or free-text
// fields. Free text is excluded deliberately: it is the usual route by
// which "anonymous" data becomes identifiable.
export const record = mutation({
  args: {
    role: v.union(v.literal("founder"), v.literal("professional")),
    professionalType: v.optional(
      v.union(
        v.literal("broker"),
        v.literal("cpa"),
        v.literal("attorney"),
        v.literal("wealth_manager"),
        v.literal("other"),
      ),
    ),
    industry: v.union(
      v.literal("construction"),
      v.literal("manufacturing"),
      v.literal("healthcare"),
      v.literal("professional_services"),
      v.literal("retail_food_hospitality"),
      v.literal("technology"),
      v.literal("transportation_logistics"),
      v.literal("other"),
    ),
    answers: v.object({
      revenue: v.boolean(),
      headcount: v.boolean(),
      profitability: v.boolean(),
      timeline: v.boolean(),
      transition: v.boolean(),
    }),
    // Post-close availability in its ruled three-way form (the boolean
    // above only records the 4-to-12-month answer). Optional: rows from
    // before the three-outcome check do not carry it.
    availability: v.optional(
      v.union(v.literal("full"), v.literal("some"), v.literal("none")),
    ),
    result: v.union(
      v.literal("pass"),
      v.literal("conversation"),
      v.array(
        v.union(
          v.literal("revenue"),
          v.literal("headcount"),
          v.literal("profitability"),
          v.literal("timeline"),
          v.literal("transition"),
        ),
      ),
    ),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("checkResponses", {
      ...args,
      createdAt: Date.now(),
    });
  },
});

/** Admin-guarded summary + recent anonymous 2-Minute Check responses. */
export const adminSummary = query({
  args: {
    limit: v.optional(v.number()),
    adminToken: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx, args.adminToken);
    const all = await ctx.db
      .query("checkResponses")
      .withIndex("by_createdAt")
      .order("desc")
      .take(args.limit ?? 500);

    let passCount = 0;
    let conversationCount = 0;
    let failCount = 0;
    const byRole: Record<string, number> = {};
    const byIndustry: Record<string, number> = {};
    const byFailReason: Record<string, number> = {};

    for (const row of all) {
      byRole[row.role] = (byRole[row.role] ?? 0) + 1;
      byIndustry[row.industry] = (byIndustry[row.industry] ?? 0) + 1;
      if (row.result === "pass") {
        passCount += 1;
      } else if (row.result === "conversation") {
        conversationCount += 1;
      } else {
        failCount += 1;
        for (const reason of row.result) {
          byFailReason[reason] = (byFailReason[reason] ?? 0) + 1;
        }
      }
    }

    return {
      total: all.length,
      passCount,
      conversationCount,
      failCount,
      byRole,
      byIndustry,
      byFailReason,
      recent: all.slice(0, 50),
    };
  },
});
