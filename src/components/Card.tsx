import type { HTMLAttributes, ReactNode } from 'react'

export interface CardProps extends HTMLAttributes<HTMLElement> {
  title?: string
  description?: string
  action?: ReactNode
  footer?: ReactNode
}

export function Card({ title, description, action, footer, children, className = '', ...props }: CardProps) {
  return (
    <article {...props} className={`ui-card ${className}`.trim()}>
      {(title || description || action) && <header className="ui-card__header">
        <div>{title && <h3 className="ui-card__title">{title}</h3>}{description && <p className="ui-card__description">{description}</p>}</div>
        {action && <div className="ui-card__action">{action}</div>}
      </header>}
      <div className="ui-card__body">{children}</div>
      {footer && <footer className="ui-card__footer">{footer}</footer>}
    </article>
  )
}
