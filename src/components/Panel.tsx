import type { ReactNode } from 'react'

interface Props {
  id?: string
  className: string
  labelledBy: string
  /** Decoration that sits behind the content */
  backdrop?: ReactNode
  children: ReactNode
}

/** One full-width section in the sliding stack. useFadeStack drives .wrap and .dim. */
export function Panel({ id, className, labelledBy, backdrop, children }: Props) {
  return (
    <section id={id} className={`panel ${className}`} aria-labelledby={labelledBy}>
      {backdrop}
      <div className="wrap">{children}</div>
      <div className="dim" aria-hidden="true" />
    </section>
  )
}

export const Aurora = () => (
  <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
)
