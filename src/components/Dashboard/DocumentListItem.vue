<script setup lang="ts">
import type { Document } from '@/types/document'
import SafeImage from '../shared/SafeImage.vue'

defineProps<{ document: Document }>()
</script>

<template>
  <div class="flex flex-row shadow-primary cursor-pointer">
    <div class="flex w-[70px] h-[70px]">
      <SafeImage
        :src="document.image"
        :default-src="'/default.png'"
        class="justify-self object-scale-down"
      />
    </div>
    <div class="flex flex-col border-l border-primary-grey p-4">
      <span class="text-sm font-semibold">{{ document.name }}</span>
      <span class="text-sm text-dark-grey">12 MB</span>
    </div>
  </div>
</template>
