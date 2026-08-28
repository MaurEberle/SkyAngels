import { useState } from 'react'
import { SloganOverlay } from '@/components/sections/Hero/SloganOverlay/SloganOverlay'
import { VideoBackground } from '@/components/sections/Hero/VideoBackground/VideoBackground'
import { heroVideos } from '@/data/videos'
import './Hero.scss'

export function Hero() {
  const [index, setIndex] = useState(0)
  const clip = heroVideos[index] ?? heroVideos[0]

  return (
    <section className="hero" id="start">
      <VideoBackground clips={heroVideos} onIndexChange={setIndex} />
      <SloganOverlay slogan={clip.slogan} sloganKey={clip.videoUrl} />
      <span className="hero__scroll">Scroll</span>
    </section>
  )
}
