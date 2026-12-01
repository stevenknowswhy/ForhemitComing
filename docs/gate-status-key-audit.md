# gate_status Key Audit — Phase 2, Step 4 build artifact

**Date:** 2026-11-30 · **Purpose:** before the client-safe views
(`supabase/006_client_safe_views.sql`) project anything out of
`cases.gate_status`, audit every key the sync writes into it and classify
each one **client-safe** or **internal** (spec:
`AUTH-PHASE2-BUILD-DRAFT-2026-11-27.md`, Step 4: "the audit list is a build
artifact, reviewed before the view ships").

**Headline result:** of the 5 top-level keys the sync writes, only **2 are
client-safe** (`stage`, `path`). The `gates` object — the one the Step 4
draft assumed would carry the four portal gates — is **internal**, and,
more importantly, **it cannot contain the four D5 gates at all** (§4). The
views therefore project only `path` from `gate_status`; the four gate
columns ship pending-by-construction pending a follow-up ruling (§5).

---

## 1. Method — where I looked

- **The writer (live):** `sync_supabase.py` in `~/stacks/forhemit-spine/` on
  macmini-server (read-only SSH inspection) — this is the copy the cron
  runs every 10 minutes. Its `gate_status` construction (lines 115–122)
  was read directly.
- **The writer (canonical copy):** `supabase/sync_spine_to_supabase.py`
  (workspace copy Stefano keeps) — identical construction at lines 116–124.
  The two copies are known to differ in two unrelated spots (gate-name
  parsing detail, health-row write); the `gate_status` shape is the same.
- **The gate producers:** `spine.py` `evaluate()` — both the workspace copy
  (`~/workspace/forhemit-spine/spine.py`) and the live server copy were
  checked for which gate names can ever emit `gate.<name>.pass/.fail`
  audit events.
- **The live audit log:** distinct `gate.*` event families in the server's
  `audit.jsonl` were enumerated.
- **Consumers (for keys read but possibly never written):** the
  deal-pipeline admin code in `forhemit-pipeline-staging`
  (`app/admin/deal-pipeline/lib/stage.ts`, `lib/queries.ts`, `types.ts`)
  and `PIPELINE-REPORT.md`.
- **Repo code search** (`search_code` on ForhemitComing) returns
  incomplete results for this repo and was not relied on; the sync does not
  live in the repo — it lives with the spine, above.

No other writer of `cases.gate_status` exists: the column is written
wholesale, once per case per sync run, as a single upserted jsonb value.
Nothing writes it partially, and no admin UI writes it.

## 2. The writer, exactly

```python
gate_status = {
    "stage":           case.get("stage"),
    "path":            case.get("path"),
    "gates":           gate_latest.get(case_id, {}),   # {name: {"result": "PASS"|"FAIL", "at": ts}}
    "items_by_status": counts,                          # {status: n} over the full checklist
}
if case.get("holds"):
    gate_status["holds"] = case["holds"]                # only present when non-empty
```

`gate_latest` is built from spine audit events of the form
`gate.<name>.pass` / `gate.<name>.fail`, keeping the latest result per
(case, name).

## 3. Key-by-key classification

| # | Key | Written? | Class | Evidence / reasoning |
|---|-----|----------|-------|----------------------|
| 1 | `stage` | Always | **Client-safe** (not projected) | The spine stage string; it is the same value the sync writes to the `cases.phase` column (writer line: `"phase": case.get("stage")`). Phase is client-facing by design (Step 7 block 1). The view projects the `phase` column, not this key — no reason to read it out of jsonb. |
| 2 | `path` | Always | **Client-safe** → projected as `engagement_path` | `'Managed'` / `'Self Guided'` — the client's own engagement track, which the client purchased and which keys the client-facing roadmap they already receive (`ROADMAP_GATES[path]` in spine.py). Reveals nothing the client doesn't know. |
| 3 | `gates` | Always (may be `{}`) | **INTERNAL** | Values are `{result: PASS/FAIL, at: timestamp}` per evaluator — FAIL state and evaluation timestamps are internal (clients see cleared/pending only, and only for the D5 gates). The possible subkeys are internal spine concepts — see §4. Never projected, in whole or in part. |
| 4 | `items_by_status` | Always | **INTERNAL** | Counts of checklist items by status across the whole (mostly internal) checklist. D4 A explicitly bars showing clients an internal-progress count. Never projected. |
| 5 | `holds` | Only when non-empty | **INTERNAL** | Keyed by EC code (e.g. `EC-066`) with hold reasons (variance detail). EC codes and hold reasons are internal by D4 A and by the drafting-lock design (EC-066 variance hold). Never projected — not even its presence/absence. |
| 6 | `stewardship` | **Never written** | **INTERNAL by default — flagged** | No writer writes this key (the sync never sets it). It is *read* by consumers (`stage.ts`: `gate_status?.stewardship === true`; `types.ts` declares it) and `PIPELINE-REPORT.md` already records it as unpopulated (gap G6). It cannot be projected — there is nothing to project — and if a future writer adds it, it must be re-audited before any client use. |

Subkeys of `gates` (for completeness — both **internal**, as part of key 3):

| Subkey | What it is | Evidence |
|--------|-----------|----------|
| `documents-ready` | The DD-package evaluator (verified hash manifest + signed attestation). Advances a case to READY-TO-ENGAGE. A pre-engagement internal quality gate — **not** the EC-042 Documents-Ready declaration, and **not** any of the four D5 gates. | spine.py `evaluate()`, `if gate == "documents-ready"` (server line 286; workspace copy identical). Live behavior documented in C1-REPORT.md (it flip-flops PASS/FAIL on re-evaluation — clearly an internal signal). |
| `closing` | The closing evaluator (EC-112 closing definition). The end-of-process internal gate — **not** the Day-90 Gate 4 (Trustee COOP sign-off). | spine.py `evaluate()`, `if gate == "closing"` (server line 309). |

These are the **only two** gate names that can ever appear: `evaluate()`
has exactly two gate branches, and the live `audit.jsonl` contains exactly
two `gate.*` families — `gate.closing.*` and `gate.documents-ready.*`
(enumerated 2026-11-30).

## 4. The flagged ambiguity — the four D5 gates have no source in gate_status

Step 4 of the build draft says to project "the four gates as
cleared/pending" from `gate_status`. The audit shows that is **not
possible from `gate_status` as written**:

- The four D5 gates (Gate 1 · Day 45 FMV Adequacy Letter, Gate 2 · Day 60
  SBA Commitment Letter, Gate 3 · Day 75 Final-structure validation,
  Gate 4 · Day 90 Trustee COOP sign-off) are **roadmap concepts**
  (`ROADMAP_GATES` in spine.py, used to render the client roadmap). No
  evaluator emits events for them, so they never appear in
  `gate_status.gates`.
- Their actual clearance state in the spine is **checklist-item review
  state**: `spine.py gate_cleared(case, gate_item)` returns true when the
  gate item's status is `reviewed`. The drafting-lock code identifies two
  gate items by EC code — **EC-077 ↔ Gate 2, EC-080 ↔ Gate 3**
  (`DRAFTING_LOCKS`, spine.py line ~430: `gname = "Gate 2" if gate ==
  "EC-077" else "Gate 3"`). The gate items for Gates 1 and 4 are not
  identified anywhere in the code or docs audited.

**How the view handles this (no fabrication):**
`client_case_status.gate_1_cleared … gate_4_cleared` are
pending-by-construction (`false`). That is truthful for every case that
exists today (all TEST cases are pre-Gate-1) and is the safe default for
any future case. The columns exist so the Step 7 portal contract is
stable. The limitation is stated in the view's header comment in
`006_client_safe_views.sql`, not just here.

## 5. What a follow-up ruling needs to decide

Before any real client relies on the gate columns, one of:

- **Option 1 (checklist-sourced):** identify all four gate items
  (EC codes) in the checklist — Gates 2/3 are EC-077/EC-080 per the
  drafting locks; Gates 1/4 need to be named — and revise the view to
  compute cleared = the gate item's mirrored status is `reviewed`
  (the mirror already carries every item's status in `checklist_items`).
- **Option 2 (spine-sourced):** have the spine record D5 gate clearance
  explicitly (e.g. evaluators or a client-safe projection key in
  `gate_status`) and re-audit that key before projecting it.

Until then: **do not wire a real client to the gate columns.** Steps 5–9
can proceed — the portal can render the four gates as pending, which is
correct behavior for a case that has cleared none — but Step 9's
verification should record this limitation explicitly.

## 6. Counts

- Top-level keys written by the sync: **5** — client-safe **2**
  (`stage`, `path`), internal **3** (`gates`, `items_by_status`, `holds`).
- `gates` subkeys possible: **2** — internal **2**.
- Consumer-referenced but never-written keys: **1** (`stewardship`) —
  internal by default, flagged.
- **Total classified: 8 — client-safe 2, internal 6.**
- Keys actually projected by the views from `gate_status`: **1** (`path`,
  as `engagement_path`). Everything else in the views comes from plain
  columns (`id`, `client_name`, `phase`, `documents_ready_at`,
  `updated_at`) or, for `client_documents_needed`, from `checklist_items`
  under the D4 A filter with EC-bearing columns excluded.
