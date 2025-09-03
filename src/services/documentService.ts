import type { Document } from '@/types/document'

const apiBaseUrl = import.meta.env.VITE_API_URL

export async function getDocuments(searchStr: string) {
  const res = await fetch(`${apiBaseUrl}/user/docs?search=${searchStr}`)
  const data: Document[] = await res.json()

  return data
}
