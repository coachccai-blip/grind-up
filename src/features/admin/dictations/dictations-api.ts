import { useQuery } from '@tanstack/react-query'
import type {
  AdminDictationResponse,
  AdminDictationsResponse,
} from '../../../../shared/schemas/dictations'
import { api } from '../../../lib/api'
import { LIVE } from '../../../lib/freshness'

/** Dictées vues par l'admin : le parcours, puis le texte et les résultats de chacune. */
export function useAdminDictations() {
  return useQuery({
    queryKey: ['admin', 'dictations'],
    queryFn: ({ signal }) => api<AdminDictationsResponse>('/api/admin/dictations', { signal }),
    ...LIVE,
  })
}

export function useAdminDictation(id: string) {
  return useQuery({
    queryKey: ['admin', 'dictation', id],
    queryFn: async ({ signal }) =>
      (
        await api<AdminDictationResponse>(`/api/admin/dictations/${encodeURIComponent(id)}`, {
          signal,
        })
      ).dictation,
    ...LIVE,
  })
}
