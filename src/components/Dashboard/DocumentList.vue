<script setup lang="ts">
import { useDocumentStore } from '@/stores/documentStore'
import LoadingIndicator from '../shared/LoadingIndicator.vue'
import DocumentListItem from './DocumentListItem.vue'

const store = useDocumentStore()
defineProps<{ isLoading: boolean }>()
</script>

<template>
  <div>
    <h3 class="text-base font-semibold mb-5">Результаты</h3>
    <div v-if="isLoading" class="flex flex-row justify-center">
      <LoadingIndicator />
    </div>
    <span class="text-sm text-dark-grey" v-if="!store.documents.length && !isLoading"
      >Ничего не найдено</span
    >
    <div class="flex flex-col gap-4">
      <DocumentListItem
        v-for="document in store.documents"
        :document
        :key="document.id"
        @click="store.selectDocument(document)"
      />
    </div>
  </div>
</template>
