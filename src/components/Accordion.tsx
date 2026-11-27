import { useState } from 'react'

type Item = { q: string; a: string }

export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = open === index
        return (
          <div className="accordion-item" key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              {item.q}
              <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && <div className="answer">{item.a}</div>}
          </div>
        )
      })}
    </div>
  )
}
