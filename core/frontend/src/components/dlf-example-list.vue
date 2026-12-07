<script setup lang="ts">
import dlfExampleListItem from "@/components/dlf-example-list-item.vue";

defineProps<{
  examples: string[];
  submitQuery: (query: string) => void;
}>();
</script>

<template>
  <section
    class="m-chip-group"
    aria-labelledby="example-questions-title"
  >
    <h2
      id="example-questions-title"
      class="m-chip-group__title"
    >
      Häufige Fragen an die KI:
    </h2>
    <ul class="m-chip-list">
      <dlf-example-list-item
        v-for="query in examples"
        :key="query"
        :content="query"
        :submit-query="submitQuery"
      ></dlf-example-list-item>
    </ul>
  </section>
</template>
