import { useEffect, useMemo, useState } from 'react'
import { craftLabels, headerCta, showreelCopy } from '@/data/content'
import { workItems } from '@/data/work'
import { WORK_FILTER_EVENT, type WorkFilter } from '@/lib/workFilter'
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog'
import './Showreel.scss'

export function Showreel() {
  const [filter, setFilter] = useState<WorkFilter>('all')
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const onFilter = (event: Event) => {
      const next = (event as CustomEvent<Exclude<WorkFilter, 'all'>>).detail
      if (next === 'action' || next === 'cinema') setFilter(next)
    }

    window.addEventListener(WORK_FILTER_EVENT, onFilter)
    return () => window.removeEventListener(WORK_FILTER_EVENT, onFilter)
  }, [])

  const items = useMemo(() => {
    if (filter === 'all') return workItems
    return workItems.filter((item) => item.track === filter)
  }, [filter])

  const active = items.find((item) => item.id === activeId) ?? null

  return (
    <section className="showreel" id="arbeiten">
      <div className="section-shell">
        <div className="showreel__intro">
          <p className="showreel__kicker">{showreelCopy.kicker}</p>
          <h2 className="showreel__title">{showreelCopy.title}</h2>
          <p className="showreel__lead">{showreelCopy.lead}</p>
        </div>

        {workItems.length > 0 ? (
          <div className="showreel__filters" role="tablist" aria-label="Arbeiten filtern">
            {showreelCopy.filters.map((option) => (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={filter === option.value}
                className={`showreel__filter${filter === option.value ? ' is-active' : ''}`}
                onClick={() => setFilter(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        ) : null}

        {items.length === 0 ? (
          <div className="showreel__empty">
            <p>{showreelCopy.empty}</p>
            <a className="showreel__empty-cta" href={headerCta.href}>
              {showreelCopy.emptyCta}
            </a>
          </div>
        ) : (
          <ul className="showreel__grid">
            {items.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="showreel__card"
                  onClick={() => setActiveId(item.id)}
                >
                  <img src={item.posterUrl} alt="" />
                  <span className="showreel__craft">{craftLabels[item.craft]}</span>
                  <span className="showreel__card-title">{item.title}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActiveId(null)}>
        <DialogContent className="showreel__dialog" showCloseButton>
          {active ? (
            <>
              <DialogTitle>{active.title}</DialogTitle>
              <video
                className="showreel__player"
                src={active.videoUrl}
                poster={active.posterUrl}
                controls
                playsInline
              />
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  )
}
