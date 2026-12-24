/**
 * 2-Minute Check criteria and outcome logic.
 *
 * Ruled eligibility (the only hard failures): $3M+ revenue, 20+
 * verifiable U.S. employees, profitable, and some post-close
 * availability (zero availability is the only availability fail).
 * Anything else that falls short, a shorter than 120-day runway or
 * availability under 4 months, does not fail the owner: it routes to
 * the third outcome, "Pass with a conversation".
 */

export type TwoMinuteCheckStepId =
  | "revenue"
  | "headcount"
  | "profitability"
  | "timeline"
  | "transition";

export type YesNoAnswer = "yes" | "no";

/** Post-close availability: the ruled three-way split. */
export type AvailabilityAnswer = "full" | "some" | "none";

export type TwoMinuteCheckAnswers = {
  revenue?: YesNoAnswer;
  headcount?: YesNoAnswer;
  profitability?: YesNoAnswer;
  timeline?: YesNoAnswer;
  transition?: AvailabilityAnswer;
};

export type TwoMinuteCheckStep = {
  id: TwoMinuteCheckStepId;
  question: string;
  /**
   * Why this criterion exists. Shown under the question while answering
   * and, for hard failures, in the result's list of what would need to
   * change.
   */
  fix: string;
  /**
   * "hard": a shortfall here is a ruled eligibility failure.
   * "conversation": a shortfall here routes to "Pass with a
   * conversation" instead of failing.
   * The transition step is neither: its three-way answer is split by
   * evaluateTwoMinuteCheck ("none" hard-fails, "some" converses).
   */
  severity: "hard" | "conversation" | "availability";
  /** Conversation-result wording for a shortfall on this step. */
  talk?: string;
  /** Set only on the transition step: the three availability choices. */
  options?: ReadonlyArray<{
    value: AvailabilityAnswer;
    label: string;
    sub?: string;
  }>;
};

export const TWO_MINUTE_CHECK_STEPS: TwoMinuteCheckStep[] = [
  {
    id: "revenue",
    question: "Does your company generate $3M or more in annual revenue?",
    fix: "Revenue of $3M or more — the structure's fixed costs need that scale to pay off for you.",
    severity: "hard",
  },
  {
    id: "headcount",
    question: "Does your company have 20 or more verifiable U.S. employees — people on U.S. payroll (W-2), not contractors or overseas staff?",
    fix: "A team of 20 or more verifiable U.S. employees (W-2 payroll, not contractors or overseas staff) — the ownership and trustee structure needs a broader base, and the count has to be documentable.",
    severity: "hard",
  },
  {
    id: "profitability",
    question: "Is your company profitable?",
    fix: "Profitability — the purchase is financed from the company's earnings, and a lender cannot underwrite a company that is not making money. How long the profitable track record runs is an underwriting detail we look at together; being profitable is the line.",
    severity: "hard",
  },
  {
    id: "timeline",
    question: "Can you allow 120 days for the transition to be structured and closed?",
    fix: "A 120-day runway is the standard path — a compliant, well-financed close cannot be rushed into 30 days. A shorter runway does not disqualify you; it changes how the close is sequenced, and that is worth a conversation.",
    severity: "conversation",
    talk: "Your runway: you cannot allow the full 120 days. A shorter runway changes how the close is sequenced, and it is worth talking through before anything is ruled in or out.",
  },
  {
    id: "transition",
    question: "After the sale closes, how available can you be to the company — not working hands-on, but reachable for agreed check-ins, introductions, and questions as the new owners settle in?",
    fix: "Some availability after closing — 4 to 12 months on call is the standard, less can work, but zero availability is the one fail here: the new owners need a bridge to you, not your daily presence.",
    severity: "availability",
    talk: "Your availability: you can be available for less than 4 months after closing. That can work — the shape of it matters enough to talk through.",
    options: [
      {
        value: "full",
        label: "4 to 12 months",
        sub: "Reachable for check-ins, introductions, and questions",
      },
      {
        value: "some",
        label: "Some, less than 4 months",
        sub: "Limited availability after closing",
      },
      {
        value: "none",
        label: "None at all",
        sub: "I cannot be available after closing",
      },
    ],
  },
];

export type TwoMinuteCheckOutcome = "pass" | "conversation" | "not_yet";

export interface TwoMinuteCheckEvaluation {
  outcome: TwoMinuteCheckOutcome;
  /** Steps that fail a ruled eligibility criterion. */
  hardFailures: TwoMinuteCheckStep[];
  /** Steps that fall short of the standard path but do not fail. */
  conversationTopics: TwoMinuteCheckStep[];
}

export function evaluateTwoMinuteCheck(
  answers: TwoMinuteCheckAnswers
): TwoMinuteCheckEvaluation {
  const hardFailures: TwoMinuteCheckStep[] = [];
  const conversationTopics: TwoMinuteCheckStep[] = [];

  for (const step of TWO_MINUTE_CHECK_STEPS) {
    if (step.id === "transition") {
      // Unanswered counts as a failure: the flow never evaluates a
      // partial answer set, and a missing answer must never read as a
      // pass.
      if (answers.transition === "none" || answers.transition === undefined) {
        hardFailures.push(step);
      } else if (answers.transition === "some") {
        conversationTopics.push(step);
      }
      continue;
    }
    const answer = answers[step.id];
    if (step.severity === "hard") {
      if (answer !== "yes") hardFailures.push(step);
    } else if (answer === "no") {
      conversationTopics.push(step);
    }
  }

  const outcome: TwoMinuteCheckOutcome =
    hardFailures.length > 0
      ? "not_yet"
      : conversationTopics.length > 0
        ? "conversation"
        : "pass";

  return { outcome, hardFailures, conversationTopics };
}

/** The steps that fail a ruled eligibility criterion (result list). */
export function getFailedSteps(
  answers: TwoMinuteCheckAnswers
): TwoMinuteCheckStep[] {
  return evaluateTwoMinuteCheck(answers).hardFailures;
}

/** The steps to talk through on a "Pass with a conversation" result. */
export function getConversationSteps(
  answers: TwoMinuteCheckAnswers
): TwoMinuteCheckStep[] {
  return evaluateTwoMinuteCheck(answers).conversationTopics;
}
