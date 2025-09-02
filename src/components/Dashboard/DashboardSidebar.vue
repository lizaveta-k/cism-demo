<script setup lang="ts">
import DocumentList from './DocumentList.vue'
</script>

<template>
  <div class="bg-secondary-bg rounded-l-lg p-5">
    <h3 class="text-base font-semibold mb-6">Поиск документа</h3>
    <input
      type="text"
      class="px-6 py-4 text-sm border border-secondary-grey border-solid rounded-lg mb-7"
      placeholder="Введите ID документа"
    />
    <DocumentList />
  </div>
</template>
