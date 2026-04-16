import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import FeedbackButton from './FeedbackButton'

describe('FeedbackButton', () => {
  it('renders the trigger button', () => {
    render(<FeedbackButton />)
    expect(screen.getByRole('button', { name: /give feedback/i })).toBeInTheDocument()
  })

  it('opens the feedback modal when trigger is clicked', async () => {
    const user = userEvent.setup()
    render(<FeedbackButton />)

    await user.click(screen.getByRole('button', { name: /give feedback/i }))

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByLabelText(/your feedback/i)).toBeInTheDocument()
  })

  it('submit button is disabled when textarea is empty', async () => {
    const user = userEvent.setup()
    render(<FeedbackButton />)

    await user.click(screen.getByRole('button', { name: /give feedback/i }))

    expect(screen.getByRole('button', { name: /submit/i })).toBeDisabled()
  })

  it('submit button is enabled when textarea has text', async () => {
    const user = userEvent.setup()
    render(<FeedbackButton />)

    await user.click(screen.getByRole('button', { name: /give feedback/i }))
    await user.type(screen.getByLabelText(/your feedback/i), 'Great app!')

    expect(screen.getByRole('button', { name: /submit/i })).not.toBeDisabled()
  })

  it('shows thank-you message after submitting feedback', async () => {
    const user = userEvent.setup()
    render(<FeedbackButton />)

    await user.click(screen.getByRole('button', { name: /give feedback/i }))
    await user.type(screen.getByLabelText(/your feedback/i), 'Really useful!')
    await user.click(screen.getByRole('button', { name: /submit/i }))

    expect(screen.getByText(/thanks for your feedback/i)).toBeInTheDocument()
  })

  it('closes the modal when the close button is clicked', async () => {
    const user = userEvent.setup()
    render(<FeedbackButton />)

    await user.click(screen.getByRole('button', { name: /give feedback/i }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /close feedback/i }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('resets the form when modal is closed and reopened', async () => {
    const user = userEvent.setup()
    render(<FeedbackButton />)

    await user.click(screen.getByRole('button', { name: /give feedback/i }))
    await user.type(screen.getByLabelText(/your feedback/i), 'Some text')
    await user.click(screen.getByRole('button', { name: /close feedback/i }))

    await user.click(screen.getByRole('button', { name: /give feedback/i }))
    expect(screen.getByLabelText(/your feedback/i)).toHaveValue('')
  })
})
