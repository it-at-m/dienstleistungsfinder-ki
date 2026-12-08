<script setup lang="ts">
defineProps<{
  content: string;
  submitQuery: (query: string) => void;
}>();
</script>

<template>
  <li>
    <button
      class="m-chip"
      type="button"
      @click="submitQuery(content)"
    >
      {{ content }}
    </button>
  </li>
</template>
