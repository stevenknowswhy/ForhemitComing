import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { usePartnerCRM } from "@forhemit/shared/features/esop-partners";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("usePartnerCRM remote mode (in-flight create reconciliation)", () => {
  it("preserves edits made while POST is in flight and flushes PATCH once server ID arrives", async () => {
    let resolvePost!: (res: Response) => void;
    const postPromise = new Promise<Response>((resolve) => {
      resolvePost = resolve;
    });

    const fetchMock = vi.fn((url: string, init?: RequestInit) => {
      if (init?.method === "POST") return postPromise;
      if (init?.method === "PATCH") {
        return Promise.resolve(
          new Response(String(init.body ?? "{}"), { status: 200 })
        );
      }
      return Promise.resolve(new Response("{}", { status: 200 }));
    });
    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() =>
      usePartnerCRM({
        apiBasePath: "/api/admin/esop-partners",
        initialContacts: [],
        dbReady: true,
      })
    );

    let tempId = 0;
    act(() => {
      const created = result.current.addContact({
        first: "Elena",
        last: "Vance",
        firm: "Vance ESOP",
        type: "Trustee",
      });
      tempId = created.id;
    });
    expect(tempId).toBeLessThan(0);

    // Edit the freshly created contact BEFORE POST finishes.
    act(() => {
      result.current.addNote(tempId, "Follow up on valuation scope");
    });
    expect(result.current.contacts[0]?.notes_log[0]?.text).toBe(
      "Follow up on valuation scope"
    );

    // Now resolve the server POST with allocated ID 77.
    await act(async () => {
      resolvePost(
        new Response(
          JSON.stringify({
            id: 77,
            first: "Elena",
            last: "Vance",
            firm: "Vance ESOP",
            type: "Trustee",
            email: "",
            phone: "",
            states: [],
            stage: "prospect",
            lastContact: "2026-12-08",
            notes: "",
            preferred: false,
            journey: {},
            notes_log: [],
            activities: [],
          }),
          { status: 201 }
        )
      );
      await postPromise;
    });

    // Server ID reconciled, local note preserved, and PATCH flushed to /77.
    await waitFor(() => {
      expect(result.current.contacts[0]?.id).toBe(77);
      expect(result.current.contacts[0]?.notes_log[0]?.text).toBe(
        "Follow up on valuation scope"
      );
      const patchCall = fetchMock.mock.calls.find(
        ([u, init]) =>
          u === "/api/admin/esop-partners/77" && init?.method === "PATCH"
      );
      expect(patchCall).toBeDefined();
      const body = JSON.parse(String(patchCall?.[1]?.body));
      expect(body.notes_log[0].text).toBe("Follow up on valuation scope");
    });
  });

  it("flushes DELETE once server ID arrives if deleted while POST is in flight", async () => {
    let resolvePost!: (res: Response) => void;
    const postPromise = new Promise<Response>((resolve) => {
      resolvePost = resolve;
    });

    const fetchMock = vi.fn((url: string, init?: RequestInit) => {
      if (init?.method === "POST") return postPromise;
      if (init?.method === "DELETE") {
        return Promise.resolve(new Response(null, { status: 204 }));
      }
      return Promise.resolve(new Response("{}", { status: 200 }));
    });
    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() =>
      usePartnerCRM({
        apiBasePath: "/api/admin/esop-partners",
        initialContacts: [],
        dbReady: true,
      })
    );

    let tempId = 0;
    act(() => {
      tempId = result.current.addContact({
        first: "Temp",
        last: "User",
        type: "Lender",
      }).id;
    });

    act(() => {
      result.current.deleteContact(tempId);
    });
    expect(result.current.contacts).toHaveLength(0);

    await act(async () => {
      resolvePost(
        new Response(
          JSON.stringify({
            id: 88,
            first: "Temp",
            last: "User",
            firm: "",
            type: "Lender",
            email: "",
            phone: "",
            states: [],
            stage: "prospect",
            lastContact: "2026-12-08",
            notes: "",
            preferred: false,
            journey: {},
            notes_log: [],
            activities: [],
          }),
          { status: 201 }
        )
      );
      await postPromise;
    });

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith("/api/admin/esop-partners/88", {
        method: "DELETE",
      });
    });
  });
});
