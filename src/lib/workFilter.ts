import type { WorkTrack } from '@/data/work'

export const WORK_FILTER_EVENT = 'sky:work-filter'

export type WorkFilter = 'all' | WorkTrack

export function requestWorkFilter(filter: WorkTrack) {
  window.dispatchEvent(new CustomEvent(WORK_FILTER_EVENT, { detail: filter }))
}
