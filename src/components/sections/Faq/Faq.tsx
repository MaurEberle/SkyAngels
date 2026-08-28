import { useState } from 'react'
import { faq, faqIntro } from '@/data/content'
import './Faq.scss'

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(faq[0]?.id ?? null)

  return (
    <section className="faq" id="faq">
      <div className="section-shell faq__layout">
        <div className="faq__intro">
          <p className="faq__kicker">{faqIntro.kicker}</p>
          <h2 className="faq__title">{faqIntro.title}</h2>
        </div>
        <div className="faq__list">
          {faq.map((item) => {
            const open = item.id === openId
            return (
              <div key={item.id} className={`faq__item${open ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="faq__question"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : item.id)}
                >
                  {item.question}
                </button>
                {open ? <p className="faq__answer">{item.answer}</p> : null}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
