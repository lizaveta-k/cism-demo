<script setup lang="ts">
import DocumentViewer from './DocumentViewer.vue'
import DashboardSidebar from './DashboardSidebar.vue'
</script>

<template>
  <main class="flex flex-row bg-white rounded-lg shadow-primary h-full">
    <DashboardSidebar />
    <DocumentViewer />
  </main>
</template>
