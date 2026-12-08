<script setup lang="ts">
import { ref, watch } from "vue";

const props = defineProps<{
  query: string;
  submitQuery: (query: string) => void;
  id: string;
  onClear: () => void;
}>();

const searchquery = ref<string>(props.query);

watch(
  () => props.query,
  (newVal) => {
    searchquery.value = newVal;
  },
  {
    immediate: true,
  }
);
</script>

<template>
  <form
    class="m-intro__search"
    role="search"
    @submit.prevent="submitQuery(searchquery)"
  >
    <label
      class="m-intro__search-label"
      :for="id"
      >Frage eingeben</label
    >
    <div class="m-intro__search-field">
      <input
        :id="id"
        v-model="searchquery"
        class="m-intro__search-input"
        type="search"
        placeholder="Frage eingeben"
      />
      <button
        v-if="searchquery"
        class="clear-search"
        type="button"
        aria-label="Eingabe löschen"
        @click="
          searchquery = '';
          onClear();
        "
      >
        <svg
          aria-hidden="true"
          class="icon"
        >
          <use xlink:href="#icon-close" />
        </svg>
      </button>
      <button
        class="m-intro__search-submit"
        type="submit"
        aria-label="Suchen"
      >
        <svg
          aria-hidden="true"
          class="icon"
        >
          <use xlink:href="#icon-search" />
        </svg>
      </button>
    </div>
  </form>
</template>

<style scoped>
.m-intro__search-input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
  display: none;
}

.clear-search {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  color: var(--mde-color-action-default);
  background: transparent;
  border: 0;
  border-radius: var(--mde-border-radius-pill);
  cursor: pointer;
}

.clear-search:focus-visible {
  outline: var(--mde-focus-ring-width) solid var(--mde-color-focus-outline);
  outline-offset: var(--mde-focus-ring-offset);
}

.icon {
  width: 1.25rem;
  height: 1.25rem;
  fill: currentColor;
}
</style>
