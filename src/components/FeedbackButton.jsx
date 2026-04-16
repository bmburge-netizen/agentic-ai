import { useState } from 'react'
import './FeedbackButton.css'

export default function FeedbackButton() {
  const [open, setOpen] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!feedback.trim()) return
    setSubmitted(true)
    setFeedback('')
  }

  function handleClose() {
    setOpen(false)
    setSubmitted(false)
    setFeedback('')
  }

  return (
    <div className="feedback-widget">
      <button className="feedback-trigger" onClick={() => setOpen(true)}>
        Give Feedback
      </button>

      {open && (
        <div className="feedback-modal" role="dialog" aria-modal="true" aria-label="Feedback">
          <div className="feedback-modal-content">
            <button className="feedback-close" onClick={handleClose} aria-label="Close feedback">
              ✕
            </button>

            {submitted ? (
              <p className="feedback-thanks">Thanks for your feedback!</p>
            ) : (
              <form onSubmit={handleSubmit}>
                <label htmlFor="feedback-input">Your feedback</label>
                <textarea
                  id="feedback-input"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Tell us what you think..."
                  rows={4}
                />
                <button type="submit" disabled={!feedback.trim()}>
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
