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
    <ul class="m-chip-list example-question-list">
      <dlf-example-list-item
        v-for="query in examples"
        :key="query"
        :content="query"
        :submit-query="submitQuery"
      ></dlf-example-list-item>
    </ul>
  </section>
</template>

<style scoped>
.example-question-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: var(--mde-spacing-200);
  row-gap: var(--mde-spacing-100);
}

.example-question-list :deep(.m-chip) {
  box-sizing: border-box;
  width: 100%;
  height: 4rem;
  justify-content: center;
  text-align: center;
}

@media (max-width: 36rem) {
  .example-question-list {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
