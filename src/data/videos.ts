export type HeroCraft = 'fpv-action' | 'fpv-cinema' | 'dji' | 'mix'
export type HeroTrack = 'action' | 'cinema' | 'both'

export type HeroVideo = {
  videoUrl: string
  slogan: string
  track: HeroTrack
  craft: HeroCraft
}

export const heroVideos: HeroVideo[] = [
  {
    videoUrl: 'https://www.pexels.com/download/video/28847703/',
    slogan: 'Mittendrin. Nicht nur darüber.',
    track: 'action',
    craft: 'fpv-action',
  },
  {
    videoUrl: 'https://www.pexels.com/download/video/29990774/',
    slogan: 'Durch den Raum. Wie eine Kamerafahrt.',
    track: 'cinema',
    craft: 'fpv-cinema',
  },
  {
    videoUrl: 'https://www.pexels.com/download/video/1093662/',
    slogan: 'Näher als jede Kamerafahrt.',
    track: 'action',
    craft: 'fpv-action',
  },
  {
    videoUrl:
      'https://assets.mixkit.co/active_storage/video_items/100223/1721860447/100223-video-720.mp4',
    slogan: 'Leise fliegen. Groß erzählen.',
    track: 'cinema',
    craft: 'dji',
  },
  {
    videoUrl: 'https://www.pexels.com/download/video/2169880/',
    slogan: 'Zwei Welten. Ein Himmel.',
    track: 'both',
    craft: 'mix',
  },
]
