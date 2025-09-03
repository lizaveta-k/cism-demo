<script setup lang="ts">
import { useDocumentStore } from '@/stores/documentStore'
import SafeImage from '../shared/SafeImage.vue'
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'

const { selectedDocument } = storeToRefs(useDocumentStore())
const documentDescription = computed(() => selectedDocument.value?.description || '')

const blob = ref(
  new Blob([documentDescription.value], {
    type: 'text/plain;charset=utf-8',
  }),
)

const urlBlob = window.URL.createObjectURL(blob.value)
</script>

<template>
  <div class="w-full flex justify-center items-start border-l border-primary-grey">
    <span v-if="!selectedDocument" class="text-sm text-dark-grey self-center"
      >Выберите документ, чтобы посмотреть его содержимое</span
    >
    <div v-if="selectedDocument" class="w-full flex p-7">
      <div class="flex justify-center items-center border border-primary-grey mr-16 w-1/2">
        <SafeImage
          :src="selectedDocument.image"
          :default-src="'/default.png'"
          class="justify-self object-scale-down"
        />
      </div>
      <div class="flex flex-col w-1/2">
        <h3 class="text-base font-semibold mb-4">{{ selectedDocument.name }}</h3>
        <div class="flex gap-4 mb-12">
          <a
            :href="urlBlob"
            :download="selectedDocument.name"
            class="px-6 py-2 border rounded-lg text-sm text-blue border-blue hover:bg-blue hover:text-white cursor-pointer"
            >Скачать</a
          >
          <button
            :disabled="!selectedDocument.image"
            class="px-6 py-2 border rounded-lg text-sm text-red border-red enabled:hover:bg-red enabled:hover:text-white cursor-pointer"
          >
            Удалить
          </button>
        </div>
        <h3 class="text-base font-semibold mb-4">Описание</h3>
        <p class="text-sm text-dark-grey">{{ selectedDocument.description }}</p>
      </div>
    </div>
  </div>
</template>
