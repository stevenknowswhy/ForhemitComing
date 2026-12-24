// @vitest-environment node

import { describe, expect, it } from "vitest";
import {
  evaluateTwoMinuteCheck,
  getConversationSteps,
  getFailedSteps,
  type TwoMinuteCheckAnswers,
} from "./twoMinuteCheck";

const ALL_PASS: TwoMinuteCheckAnswers = {
  revenue: "yes",
  headcount: "yes",
  profitability: "yes",
  timeline: "yes",
  transition: "full",
};

describe("evaluateTwoMinuteCheck", () => {
  it("passes when every ruled criterion is met on the standard path", () => {
    const result = evaluateTwoMinuteCheck(ALL_PASS);
    expect(result.outcome).toBe("pass");
    expect(result.hardFailures).toEqual([]);
    expect(result.conversationTopics).toEqual([]);
  });

  it("hard-fails on each ruled eligibility criterion", () => {
    for (const id of ["revenue", "headcount", "profitability"] as const) {
      const result = evaluateTwoMinuteCheck({ ...ALL_PASS, [id]: "no" });
      expect(result.outcome).toBe("not_yet");
      expect(result.hardFailures.map((s) => s.id)).toEqual([id]);
    }
  });

  it("hard-fails on zero post-close availability, and only there", () => {
    const result = evaluateTwoMinuteCheck({ ...ALL_PASS, transition: "none" });
    expect(result.outcome).toBe("not_yet");
    expect(result.hardFailures.map((s) => s.id)).toEqual(["transition"]);
  });

  it("routes availability under 4 months to a conversation, not a fail", () => {
    const result = evaluateTwoMinuteCheck({ ...ALL_PASS, transition: "some" });
    expect(result.outcome).toBe("conversation");
    expect(result.hardFailures).toEqual([]);
    expect(result.conversationTopics.map((s) => s.id)).toEqual(["transition"]);
  });

  it("routes a short runway to a conversation, not a fail", () => {
    const result = evaluateTwoMinuteCheck({ ...ALL_PASS, timeline: "no" });
    expect(result.outcome).toBe("conversation");
    expect(result.hardFailures).toEqual([]);
    expect(result.conversationTopics.map((s) => s.id)).toEqual(["timeline"]);
  });

  it("collects both conversation topics at once", () => {
    const result = evaluateTwoMinuteCheck({
      ...ALL_PASS,
      timeline: "no",
      transition: "some",
    });
    expect(result.outcome).toBe("conversation");
    expect(result.conversationTopics.map((s) => s.id)).toEqual([
      "timeline",
      "transition",
    ]);
  });

  it("a hard failure dominates any conversation topic", () => {
    const result = evaluateTwoMinuteCheck({
      ...ALL_PASS,
      revenue: "no",
      timeline: "no",
      transition: "some",
    });
    expect(result.outcome).toBe("not_yet");
    expect(result.hardFailures.map((s) => s.id)).toEqual(["revenue"]);
  });

  it("never passes an incomplete answer set", () => {
    expect(evaluateTwoMinuteCheck({}).outcome).toBe("not_yet");
    expect(
      evaluateTwoMinuteCheck({ revenue: "yes", headcount: "yes" }).outcome
    ).toBe("not_yet");
  });
});

describe("getFailedSteps / getConversationSteps", () => {
  it("getFailedSteps returns only hard failures", () => {
    const answers: TwoMinuteCheckAnswers = {
      ...ALL_PASS,
      headcount: "no",
      timeline: "no",
    };
    expect(getFailedSteps(answers).map((s) => s.id)).toEqual(["headcount"]);
    expect(getConversationSteps(answers).map((s) => s.id)).toEqual([
      "timeline",
    ]);
  });
});
