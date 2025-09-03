<script setup lang="ts">
defineProps<{ src?: string; defaultSrc: string }>()
</script>

<template>
  <img :src="src || defaultSrc" :onerror="`this.src = '${defaultSrc}'`" />
</template>
