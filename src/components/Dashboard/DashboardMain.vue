<script setup lang="ts">
import DocumentViewer from './DocumentViewer.vue'
import DashboardSidebar from './DashboardSidebar.vue'
</script>

<template>
  <main class="flex flex-row bg-white rounded-lg shadow-primary min-h-[80vh]">
    <DashboardSidebar />
    <DocumentViewer />
  </main>
</template>
