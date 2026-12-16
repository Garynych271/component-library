import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { Badge, Button, Card, Input, Modal, Select } from './index'

afterEach(() => cleanup())

describe('Button', () => {
  it('runs its action and exposes variant and size', async () => {
    const onClick = vi.fn()
    render(<Button variant="outline" size="lg" onClick={onClick}>Continue</Button>)
    const button = screen.getByRole('button', { name: 'Continue' })
    expect(button).toHaveClass('ui-button--outline', 'ui-button--lg')
    await userEvent.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('blocks interaction while loading or disabled', async () => {
    const onClick = vi.fn()
    render(<><Button loading onClick={onClick}>Saving</Button><Button disabled onClick={onClick}>Disabled</Button></>)
    expect(screen.getByRole('button', { name: 'Saving' })).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('button', { name: 'Saving' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Disabled' })).toBeDisabled()
    await userEvent.click(screen.getByRole('button', { name: 'Saving' }))
    expect(onClick).not.toHaveBeenCalled()
  })
})

describe('Input', () => {
  it('connects its label, hint, and validation error', async () => {
    const onChange = vi.fn()
    const { rerender } = render(<Input label="Email" hint="Use your work email" onChange={onChange} />)
    const input = screen.getByRole('textbox', { name: 'Email' })
    expect(input).toHaveAccessibleDescription('Use your work email')
    await userEvent.type(input, 'a')
    expect(onChange).toHaveBeenCalled()
    rerender(<Input label="Email" error="Invalid email" />)
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Invalid email')
  })

  it('honors disabled', () => {
    render(<Input label="Locked" disabled />)
    expect(screen.getByRole('textbox', { name: 'Locked' })).toBeDisabled()
  })
})

describe('Select', () => {
  const options = [{ value: 'reader', label: 'Reader' }, { value: 'editor', label: 'Editor' }] as const

  it('reports a typed option selection', async () => {
    const onValueChange = vi.fn()
    render(<Select label="Role" options={options} value="" onValueChange={onValueChange} placeholder="Choose" />)
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Role' }), 'editor')
    expect(onValueChange).toHaveBeenCalledWith('editor')
  })

  it('connects an error message', () => {
    render(<Select label="Role" options={options} value="" onValueChange={() => {}} placeholder="Choose" error="Required" />)
    const select = screen.getByRole('combobox', { name: 'Role' })
    expect(select).toHaveAttribute('aria-invalid', 'true')
    expect(select).toHaveAccessibleDescription('Required')
  })
})

describe('Badge', () => {
  it('renders semantic color and optional decorative dot', () => {
    render(<Badge variant="success" dot>Active</Badge>)
    const badge = screen.getByText('Active')
    expect(badge).toHaveClass('ui-badge--success')
    expect(badge.querySelector('.ui-badge__dot')).toHaveAttribute('aria-hidden', 'true')
  })
})

describe('Card', () => {
  it('renders header, content, action, and footer', () => {
    render(<Card title="Project" description="Overview" action={<Button>Open</Button>} footer={<span>Updated today</span>}><p>Content</p></Card>)
    expect(screen.getByRole('heading', { name: 'Project' })).toBeInTheDocument()
    expect(screen.getByText('Overview')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument()
    expect(screen.getByText('Content')).toBeInTheDocument()
    expect(screen.getByText('Updated today')).toBeInTheDocument()
  })
})

describe('Modal', () => {
  function Example() {
    const [open, setOpen] = useState(false)
    return <><Button onClick={() => setOpen(true)}>Open dialog</Button><Modal open={open} onClose={() => setOpen(false)} title="Details" description="Example dialog" footer={<Button onClick={() => setOpen(false)}>Done</Button>}><a href="#details">Details link</a></Modal></>
  }

  it('moves focus in, traps Tab, closes with Escape, and restores focus', async () => {
    const user = userEvent.setup()
    render(<Example />)
    const trigger = screen.getByRole('button', { name: 'Open dialog' })
    await user.click(trigger)
    const dialog = screen.getByRole('dialog', { name: 'Details' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveAccessibleDescription('Example dialog')
    expect(screen.getByRole('button', { name: 'Close dialog' })).toHaveFocus()
    await user.tab({ shift: true })
    expect(screen.getByRole('button', { name: 'Done' })).toHaveFocus()
    await user.tab()
    expect(screen.getByRole('button', { name: 'Close dialog' })).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('closes using its close control', async () => {
    render(<Example />)
    await userEvent.click(screen.getByRole('button', { name: 'Open dialog' }))
    await userEvent.click(screen.getByRole('button', { name: 'Close dialog' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
