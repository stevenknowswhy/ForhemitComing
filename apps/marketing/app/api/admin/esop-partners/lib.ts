// Serializers between Supabase public.esop_partners rows and PartnerContact.

import type {
  Activity,
  EngagementStage,
  JourneyStepState,
  Note,
  PartnerContact,
  PartnerType,
} from "@forhemit/shared/features/esop-partners";

export interface EsopPartnerRow {
  id: number;
  first_name: string;
  last_name: string;
  firm: string;
  partner_type: string;
  email: string;
  phone: string;
  states: string[];
  stage: string;
  last_contact: string;
  notes: string;
  preferred: boolean;
  journey: Record<string, JourneyStepState>;
  notes_log: Note[];
  activities: Activity[];
}

export type EsopPartnerInsertRow = Omit<EsopPartnerRow, "id">;

const VALID_TYPES = new Set<PartnerType>([
  "Lender",
  "Attorney",
  "CPA",
  "Administrator",
  "Appraiser",
  "Trustee",
  "Financial Advisor",
  "Other",
]);

const VALID_STAGES = new Set<EngagementStage>([
  "prospect",
  "introduced",
  "active",
  "preferred",
  "dormant",
]);

function normalizeType(value: unknown): PartnerType {
  if (typeof value === "string" && VALID_TYPES.has(value as PartnerType)) {
    return value as PartnerType;
  }
  return "Other";
}

function normalizeStage(value: unknown): EngagementStage {
  if (typeof value === "string" && VALID_STAGES.has(value as EngagementStage)) {
    return value as EngagementStage;
  }
  return "prospect";
}

export function rowToPartner(row: EsopPartnerRow): PartnerContact {
  return {
    id: Number(row.id),
    first: row.first_name ?? "",
    last: row.last_name ?? "",
    firm: row.firm ?? "",
    type: normalizeType(row.partner_type),
    email: row.email ?? "",
    phone: row.phone ?? "",
    states: Array.isArray(row.states) ? row.states : [],
    stage: normalizeStage(row.stage),
    lastContact: row.last_contact ?? "",
    notes: row.notes ?? "",
    preferred: Boolean(row.preferred),
    journey:
      row.journey && typeof row.journey === "object" ? row.journey : {},
    notes_log: Array.isArray(row.notes_log) ? row.notes_log : [],
    activities: Array.isArray(row.activities) ? row.activities : [],
  };
}

/** Build a row WITHOUT `id` so Postgres allocates a unique identity ID on POST. */
export function partnerToInsertRow(
  contact: Partial<PartnerContact>
): EsopPartnerInsertRow {
  return {
    first_name: String(contact.first ?? ""),
    last_name: String(contact.last ?? ""),
    firm: String(contact.firm ?? ""),
    partner_type: normalizeType(contact.type),
    email: String(contact.email ?? ""),
    phone: String(contact.phone ?? ""),
    states: Array.isArray(contact.states) ? contact.states.map(String) : [],
    stage: normalizeStage(contact.stage),
    last_contact: String(contact.lastContact ?? ""),
    notes: String(contact.notes ?? ""),
    preferred: Boolean(contact.preferred),
    journey:
      contact.journey && typeof contact.journey === "object"
        ? contact.journey
        : {},
    notes_log: Array.isArray(contact.notes_log) ? contact.notes_log : [],
    activities: Array.isArray(contact.activities) ? contact.activities : [],
  };
}

export function partnerToRow(contact: PartnerContact): EsopPartnerRow {
  const id = Number(contact.id);
  if (!Number.isInteger(id) || id < 1) {
    throw new Error("Partner contact id must be a positive integer");
  }
  return {
    id,
    ...partnerToInsertRow(contact),
  };
}
