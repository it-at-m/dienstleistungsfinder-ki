import { flushPromises, mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";

import CategoryService from "../src/api/CategoryService";
import ConfigService from "../src/api/ConfigService";
import KeywordService from "../src/api/KeywordService";
import SearchService from "../src/api/SearchService";
import Widget from "../src/dlf-search-webcomponent.ce.vue";
import { DEFAULT_FRONTEND_CONFIG } from "../src/util/constants";

describe("search widget", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(ConfigService, "get").mockResolvedValue(DEFAULT_FRONTEND_CONFIG);
    vi.spyOn(CategoryService, "list").mockResolvedValue([]);
    vi.spyOn(KeywordService, "list").mockResolvedValue([]);
    HTMLElement.prototype.scrollIntoView = vi.fn();
  });

  it("searches an example and shows the answer and feedback", async () => {
    const search = vi
      .spyOn(SearchService, "search")
      .mockImplementation(
        async (_query, onProcessed, _onFailure, onComplete, onRetrieval) => {
          onRetrieval({
            run_id: "run-1",
            retrieval_documents: [],
            enhanced_query: { query: "Frage", was_enhanced: false },
          });
          onProcessed({
            doc_base_name: "Wohnsitz anmelden",
            doc_url: "https://example.com/wohnsitz",
            answer_text: "Originaltext",
            ai_response: "Die Antwort",
          });
          onComplete();
        }
      );
    const score = vi.spyOn(SearchService, "score").mockResolvedValue();
    const wrapper = mount(Widget);
    await flushPromises();

    await wrapper.get(".m-chip").trigger("click");
    await flushPromises();
    expect(search.mock.calls[0]?.[0]).toBe(DEFAULT_FRONTEND_CONFIG.examples[0]);
    expect(wrapper.text()).toContain("Die Antwort");
    expect(wrapper.text()).toContain(
      "Haben Sie eine passende Antwort erhalten?"
    );
    await wrapper.get('input[type="checkbox"]').setValue(true);
    expect(wrapper.text()).toContain("Originaltext");
    expect(wrapper.text()).not.toContain("Die Antwort");

    await wrapper
      .findAll("button")
      .find((button) => button.text().includes("Ja, ich bin zufrieden"))!
      .trigger("click");
    expect(score).toHaveBeenCalledWith({ run_id: "run-1", value: true });
    expect(wrapper.text()).toContain("Danke für Ihre Rückmeldung!");
  });

  it("shows the empty state and returns to the examples when cleared", async () => {
    vi.spyOn(SearchService, "search").mockImplementation(
      async (_query, _onProcessed, _onFailure, onComplete) => onComplete()
    );
    const wrapper = mount(Widget);
    await flushPromises();
    await wrapper.get("input[type=search]").setValue("Unbekannt");
    await wrapper.get("form[role=search]").trigger("submit");
    await flushPromises();
    expect(wrapper.text()).toContain("keine passende Dienstleistung");

    await wrapper.get('button[aria-label="Eingabe löschen"]').trigger("click");
    expect(wrapper.text()).toContain("Häufige Fragen an die KI");
  });

  it("shows search errors", async () => {
    vi.spyOn(SearchService, "search").mockImplementation(
      async (_query, _onProcessed, _onFailure, onComplete) => {
        onComplete();
        throw "Suche nicht verfügbar";
      }
    );
    const wrapper = mount(Widget);
    await flushPromises();
    await wrapper.get("input[type=search]").setValue("Frage");
    await wrapper.get("form[role=search]").trigger("submit");
    await flushPromises();
    expect(wrapper.text()).toContain("Suche nicht verfügbar");
  });
});
