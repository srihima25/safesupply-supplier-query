import { formatDateTime } from '../utils/helpers'

export default function Timeline({ steps }) {
  return (
    <ol className="timeline" aria-label="Query progress timeline">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1
        return (
          <li
            key={step.step}
            className={`timeline__item ${step.completed ? 'timeline__item--completed' : ''} ${!step.completed && steps[index - 1]?.completed ? 'timeline__item--current' : ''}`}
          >
            <div className="timeline__marker" aria-hidden="true">
              {step.completed ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 6L9 17l-5-5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <span className="timeline__dot" />
              )}
            </div>
            {!isLast && <div className="timeline__line" aria-hidden="true" />}
            <div className="timeline__content">
              <span className="timeline__step">{step.step}</span>
              <span className="timeline__date">{formatDateTime(step.date)}</span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
