// /admin/esop-partners (B7.3) — Server shell fetching durable partner records
// from Supabase (public.esop_partners). Degrades gracefully with a notice if
// supabase/007_esop_partners.sql has not been applied yet.

import type { Metadata } from "next";
import type { PartnerContact } from "@forhemit/shared/features/esop-partners";
import { sbGet, supabaseConfigured } from "@/app/admin/lib/supabase";
import {
  type EsopPartnerRow,
  rowToPartner,
} from "@/app/api/admin/esop-partners/lib";
import { ESOPPartnerCRM } from "./components/ESOPPartnerCRM";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ESOP Partner CRM",
  description:
    "Manage ESOP partner relationships, track onboarding journeys, and monitor engagement",
};

async function loadPartners(): Promise<{
  contacts: PartnerContact[];
  dbReady: boolean;
  notice: string | null;
}> {
  if (!supabaseConfigured()) {
    return {
      contacts: [],
      dbReady: false,
      notice:
        "Supabase is not configured on the server, so ESOP Partner records are read-only empty.",
    };
  }
  try {
    const rows = await sbGet<EsopPartnerRow[]>(
      "esop_partners?select=*&order=id.asc"
    );
    return {
      contacts: rows.map(rowToPartner),
      dbReady: true,
      notice: null,
    };
  } catch (e) {
    const detail = e instanceof Error ? e.message.slice(0, 160) : "unknown error";
    return {
      contacts: [],
      dbReady: false,
      notice: `Could not load ESOP Partners from Supabase (${detail}). Run supabase/007_esop_partners.sql in the Supabase SQL editor to enable durable persistence.`,
    };
  }
}

export default async function ESOPPartnersPage() {
  const { contacts, dbReady, notice } = await loadPartners();
  return (
    <ESOPPartnerCRM
      initialContacts={contacts}
      dbReady={dbReady}
      notice={notice}
    />
  );
}
