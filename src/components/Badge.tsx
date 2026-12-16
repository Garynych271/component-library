import type { HTMLAttributes } from 'react'

export type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  dot?: boolean
}

export function Badge({ variant = 'neutral', dot = false, children, className = '', ...props }: BadgeProps) {
  return <span {...props} className={`ui-badge ui-badge--${variant} ${className}`.trim()}>{dot && <span className="ui-badge__dot" aria-hidden="true" />}{children}</span>
}
