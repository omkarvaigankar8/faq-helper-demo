import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Accordion, type AccordionEntry } from './Accordion'

const mockItems: AccordionEntry[] = [
  {
    question: 'First question?',
    answer: 'First answer.',
  },
  {
    question: 'Second question?',
    answer: 'Second answer.',
  },
]

describe('Accordion', () => {
  it('opens a panel when its trigger is clicked', async () => {
    const user = userEvent.setup()
    render(<Accordion items={mockItems} />)

    const firstTrigger = screen.getByRole('button', { name: 'First question?' })
    expect(firstTrigger).toHaveAttribute('aria-expanded', 'false')

    await user.click(firstTrigger)

    expect(firstTrigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('First answer.')).toBeVisible()
  })

  it('closes an open panel when its trigger is clicked again', async () => {
    const user = userEvent.setup()
    render(<Accordion items={mockItems} />)

    const firstTrigger = screen.getByRole('button', { name: 'First question?' })

    await user.click(firstTrigger)
    expect(firstTrigger).toHaveAttribute('aria-expanded', 'true')

    await user.click(firstTrigger)

    expect(firstTrigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText('First answer.')).not.toBeVisible()
  })

  it('closes the previously open panel when another panel is opened', async () => {
    const user = userEvent.setup()
    render(<Accordion items={mockItems} />)

    const firstTrigger = screen.getByRole('button', { name: 'First question?' })
    const secondTrigger = screen.getByRole('button', { name: 'Second question?' })

    await user.click(firstTrigger)
    expect(firstTrigger).toHaveAttribute('aria-expanded', 'true')

    await user.click(secondTrigger)

    expect(firstTrigger).toHaveAttribute('aria-expanded', 'false')
    expect(secondTrigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Second answer.')).toBeVisible()
    expect(screen.getByText('First answer.')).not.toBeVisible()
  })
})
