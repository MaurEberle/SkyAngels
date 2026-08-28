import type { HeroCraft, HeroTrack } from '@/data/videos'

export type WorkTrack = Exclude<HeroTrack, 'both'>
export type WorkCraft = Exclude<HeroCraft, 'mix'>

export type WorkItem = {
  id: string
  title: string
  track: WorkTrack
  craft: WorkCraft
  videoUrl: string
  posterUrl: string
  client?: string
}

export const workItems: WorkItem[] = []
