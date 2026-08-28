import { useEffect, useRef, useState } from 'react'
import type { HeroVideo } from '@/data/videos'
import './VideoBackground.scss'

const CLIP_DURATION_MS = 7000
const FADE_DURATION_MS = 900

type VideoBackgroundProps = {
  clips: readonly HeroVideo[]
  onIndexChange?: (index: number) => void
}

export function VideoBackground({ clips, onIndexChange }: VideoBackgroundProps) {
  const [activeSlot, setActiveSlot] = useState<0 | 1>(0)
  const [slotIndex, setSlotIndex] = useState<[number, number]>([
    0,
    clips.length > 1 ? 1 : 0,
  ])

  const videosRef = useRef<[HTMLVideoElement | null, HTMLVideoElement | null]>([
    null,
    null,
  ])
  const activeSlotRef = useRef<0 | 1>(0)
  const slotIndexRef = useRef<[number, number]>([0, clips.length > 1 ? 1 : 0])
  const fadingRef = useRef(false)
  const onIndexChangeRef = useRef(onIndexChange)

  activeSlotRef.current = activeSlot
  slotIndexRef.current = slotIndex
  onIndexChangeRef.current = onIndexChange

  useEffect(() => {
    const first = videosRef.current[0]
    if (!first) return

    const tryPlay = () => {
      first.muted = true
      void first.play()
    }

    tryPlay()
    first.addEventListener('canplay', tryPlay)
    return () => first.removeEventListener('canplay', tryPlay)
  }, [])

  useEffect(() => {
    if (clips.length < 2) return

    let fadeTimer = 0

    const advance = () => {
      if (fadingRef.current) return
      fadingRef.current = true

      const currentSlot = activeSlotRef.current
      const incomingSlot: 0 | 1 = currentSlot === 0 ? 1 : 0
      const currentIdx = slotIndexRef.current[currentSlot]
      const nextIdx = (currentIdx + 1) % clips.length
      const upcomingIdx = (nextIdx + 1) % clips.length
      const incoming = videosRef.current[incomingSlot]

      if (incoming) {
        incoming.muted = true
        const startIncoming = () => {
          try {
            incoming.currentTime = 0
          } catch {
            // Some sources throw until metadata is ready.
          }
          void incoming.play()
        }

        if (incoming.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
          startIncoming()
        } else {
          incoming.addEventListener('canplay', startIncoming, { once: true })
        }
      }

      setActiveSlot(incomingSlot)
      onIndexChangeRef.current?.(nextIdx)

      fadeTimer = window.setTimeout(() => {
        videosRef.current[currentSlot]?.pause()
        setSlotIndex((current) =>
          incomingSlot === 0 ? [current[0], upcomingIdx] : [upcomingIdx, current[1]],
        )
        fadingRef.current = false
      }, FADE_DURATION_MS)
    }

    const intervalId = window.setInterval(advance, CLIP_DURATION_MS)
    return () => {
      window.clearInterval(intervalId)
      window.clearTimeout(fadeTimer)
    }
  }, [clips.length])

  return (
    <div className="video-background is-ready">
      <div className="video-background__inner">
        {([0, 1] as const).map((slot) => {
          const clip = clips[slotIndex[slot]]
          if (!clip) return null

          return (
            <video
              key={slot}
              ref={(node) => {
                videosRef.current[slot] = node
              }}
              className={`video-background__player${slot === activeSlot ? ' is-active' : ''}`}
              src={clip.videoUrl}
              muted
              playsInline
              loop
              autoPlay={slot === 0}
              preload="auto"
            />
          )
        })}
      </div>
    </div>
  )
}
