import { company, loaderCaption } from '@/data/content'
import './LoadingSpinner.scss'

type LoadingSpinnerProps = {
  progress: number
  visible: boolean
}

export function LoadingSpinner({ progress, visible }: LoadingSpinnerProps) {
  return (
    <div
      className={`loading-spinner${visible ? '' : ' is-hidden'}`}
      role="status"
      aria-live="polite"
      aria-busy={visible}
    >
      <div className="loading-spinner__stage">
        <div className="loading-spinner__orbit" aria-hidden="true">
          <span className="loading-spinner__ring loading-spinner__ring--outer" />
          <span className="loading-spinner__ring loading-spinner__ring--mid" />
          <span className="loading-spinner__ring loading-spinner__ring--inner" />
          <span className="loading-spinner__core">{progress}%</span>
        </div>
        <p className="loading-spinner__brand">{company.name}</p>
        <p className="loading-spinner__caption">{loaderCaption}</p>
      </div>
    </div>
  )
}
