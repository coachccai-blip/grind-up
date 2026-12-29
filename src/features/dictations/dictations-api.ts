import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type {
  CorrectionResponse,
  FinishDictationResponse,
  StudentDictationResponse,
  StudentDictationsResponse,
} from '../../../shared/schemas/dictations'
import { api } from '../../lib/api'
import { LIVE } from '../../lib/freshness'
import { progressKey } from '../student/progress-api'

/** Dictées de l'élève connecté. */
const listKey = ['student', 'dictations'] as const
const detailKey = (id: string) => ['student', 'dictation', id] as const
const address = (id: string) => `/api/dictations/${encodeURIComponent(id)}`

export function useDictations() {
  return useQuery({
    queryKey: listKey,
    queryFn: ({ signal }) => api<StudentDictationsResponse>('/api/dictations', { signal }),
    ...LIVE,
  })
}

export function useDictation(id: string) {
  return useQuery({
    queryKey: detailKey(id),
    queryFn: async ({ signal }) =>
      (await api<StudentDictationResponse>(address(id), { signal })).dictation,
  })
}

export function useOpenCorrection(id: string) {
  return useMutation({
    mutationFn: () =>
      api<CorrectionResponse>(`${address(id)}/correction`, { method: 'POST', body: {} }),
  })
}

export function useFinishDictation(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ runId, missed }: { runId: string; missed: number[] }) =>
      api<FinishDictationResponse>(`${address(id)}/runs/${runId}`, {
        method: 'POST',
        body: { missed },
      }),
    onSuccess: ({ dictation }) => {
      queryClient.setQueryData(detailKey(id), dictation)
      void queryClient.invalidateQueries({ queryKey: listKey })
      void queryClient.invalidateQueries({ queryKey: progressKey })
    },
  })
}
