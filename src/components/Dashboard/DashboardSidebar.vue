<script setup lang="ts">
import { ref, shallowRef, watch } from 'vue'
import { refDebounced } from '@vueuse/core'
import DocumentList from './DocumentList.vue'
import { useDocumentStore } from '@/stores/documentStore'
import { getDocuments } from '@/services/documentService'
import type { Document } from '@/types/document'
import { toast } from 'vue3-toastify'

const store = useDocumentStore()

const searchString = shallowRef('')
const debouncedSearchString = refDebounced(searchString, 300)

const isLoading = ref(false)

watch(debouncedSearchString, async () => {
  try {
    store.$reset()
    isLoading.value = true
    const data: Document[] = await getDocuments(debouncedSearchString.value)
    store.loadDocuments(data)
  } catch (e) {
    toast(`Ошибка поиска: ${e}`, {
      autoClose: 5000,
      type: 'error',
      position: toast.POSITION.TOP_CENTER,
    })
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="bg-secondary-bg rounded-l-lg p-5">
    <h3 class="text-base font-semibold mb-6">Поиск документа</h3>
    <input
      type="text"
      class="px-6 py-4 text-sm border border-secondary-grey border-solid rounded-lg mb-7"
      placeholder="Введите ID документа"
      v-model="searchString"
    />
    <DocumentList :isLoading />
  </div>
</template>
