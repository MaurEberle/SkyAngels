import { useEffect, useRef, useState } from 'react'
import './SloganOverlay.scss'

const FADE_MS = 700
const GAP_MS = 500

type SloganOverlayProps = {
  slogan: string
  sloganKey: string
}

export function SloganOverlay({ slogan, sloganKey }: SloganOverlayProps) {
  const [displayed, setDisplayed] = useState(slogan)
  const [visible, setVisible] = useState(true)
  const displayedRef = useRef(slogan)

  useEffect(() => {
    if (slogan === displayedRef.current) return

    setVisible(false)

    const swapTimer = window.setTimeout(() => {
      displayedRef.current = slogan
      setDisplayed(slogan)
    }, FADE_MS)

    const showTimer = window.setTimeout(() => {
      setVisible(true)
    }, FADE_MS + GAP_MS)

    return () => {
      window.clearTimeout(swapTimer)
      window.clearTimeout(showTimer)
    }
  }, [slogan, sloganKey])

  return (
    <div className="slogan-overlay">
      <h1
        className={`slogan-overlay__text${visible ? ' is-visible' : ''}`}
        aria-live="polite"
      >
        {displayed}
      </h1>
    </div>
  )
}
