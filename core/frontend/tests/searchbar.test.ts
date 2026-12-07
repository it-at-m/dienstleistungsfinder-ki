import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";

import Searchbar from "../src/components/dlf-searchbar.vue";

describe("search bar", () => {
  it("labels the input and submits a question", async () => {
    const submitQuery = vi.fn();
    const wrapper = mount(Searchbar, {
      props: { id: "search", query: "", submitQuery, onClear: vi.fn() },
    });

    const input = wrapper.get("input");
    expect(
      input.attributes("aria-label") ||
        wrapper.find(`label[for="${input.attributes("id")}"]`).text()
    ).toBeTruthy();
    await input.setValue("Wohnsitz anmelden");
    await wrapper.get("form").trigger("submit");
    expect(submitQuery).toHaveBeenCalledWith("Wohnsitz anmelden");
  });

  it("clears the question and resets the search", async () => {
    const onClear = vi.fn();
    const wrapper = mount(Searchbar, {
      props: { id: "search", query: "Wohnsitz", submitQuery: vi.fn(), onClear },
    });

    await wrapper.get('button[aria-label="Eingabe löschen"]').trigger("click");
    expect((wrapper.get("input").element as HTMLInputElement).value).toBe("");
    expect(onClear).toHaveBeenCalledOnce();
  });
});
