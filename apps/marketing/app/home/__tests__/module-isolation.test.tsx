import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { ModuleRenderer } from "@forhemit/shared/modules";
import { homepageContent } from "../content";
import { pricingContent } from "../../pricing/content";
import { disclosuresContent } from "../../disclosures/content";

/**
 * Enforces Hard Gate G3 / D97 / D107: hiding any module instance via
 * `visible: false` or deleting it from a page's content array removes
 * only that module and leaves every remaining module's DOM, id, and
 * data-module attribute identical.
 */
describe("Module isolation (G3 / D97 / D107)", () => {
  it("hiding any homepage module with visible:false leaves all other modules identical", () => {
    const { container: full } = render(
      <ModuleRenderer modules={homepageContent.modules} />,
    );
    const fullIds = Array.from(full.querySelectorAll("[data-module]")).map((el) =>
      el.getAttribute("data-module"),
    );
    expect(fullIds.length).toBe(homepageContent.modules.length);

    const hiddenId = "evidence-names";
    const withHidden = homepageContent.modules.map((m) =>
      m.id === hiddenId ? { ...m, visible: false } : m,
    );
    const { container: hiddenDom } = render(<ModuleRenderer modules={withHidden} />);
    const hiddenIds = Array.from(hiddenDom.querySelectorAll("[data-module]")).map((el) =>
      el.getAttribute("data-module"),
    );

    expect(hiddenIds).toEqual(fullIds.filter((id) => id !== hiddenId));
    for (const id of hiddenIds) {
      const beforeHtml = full.querySelector(`[data-module="${id}"]`)?.outerHTML;
      const afterHtml = hiddenDom.querySelector(`[data-module="${id}"]`)?.outerHTML;
      expect(afterHtml).toBe(beforeHtml);
    }
  });

  it("deleting a module instance from pricing leaves every remaining module identical", () => {
    const { container: full } = render(
      <ModuleRenderer modules={pricingContent.modules} />,
    );
    const targetId = pricingContent.modules[1].id;
    const withoutTarget = pricingContent.modules.filter((m) => m.id !== targetId);
    const { container: trimmed } = render(<ModuleRenderer modules={withoutTarget} />);

    expect(trimmed.querySelector(`[data-module="${targetId}"]`)).toBeNull();
    for (const mod of withoutTarget) {
      const beforeHtml = full.querySelector(`[data-module="${mod.id}"]`)?.outerHTML;
      const afterHtml = trimmed.querySelector(`[data-module="${mod.id}"]`)?.outerHTML;
      expect(afterHtml).toBe(beforeHtml);
    }
  });

  it("renders disclosures cleanly with stable module id", () => {
    const { container } = render(
      <ModuleRenderer modules={disclosuresContent.modules} />,
    );
    const section = container.querySelector('[data-module="notes"]');
    expect(section).not.toBeNull();
    expect(section?.getAttribute("id")).toBe("notes");
  });
});
