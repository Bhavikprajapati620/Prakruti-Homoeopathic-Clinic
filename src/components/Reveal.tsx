import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  variant?: 'up' | 'fade' | 'left' | 'scale'
  style?: CSSProperties
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'up',
  style,
}: Props) {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll reveal-${variant}${inView ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      style={{ ...style, transitionDelay: delay ? `${delay}ms` : undefined }}
    >
      {children}
    </div>
  )
}
