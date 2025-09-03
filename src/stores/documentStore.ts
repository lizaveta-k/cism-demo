import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'
import type { Document } from '@/types/document'

export const useDocumentStore = defineStore('document', () => {
  const documents: Ref<Document[]> = ref([])

  const selectedDocument: Ref<Document | undefined> = ref()

  const loadDocuments = function (data: Document[]) {
    documents.value = data
  }

  const selectDocument = function (document: Document) {
    selectedDocument.value = document
  }

  const $reset = function () {
    documents.value = []
    selectedDocument.value = undefined
  }

  return { documents, selectedDocument, selectDocument, loadDocuments, $reset }
})
