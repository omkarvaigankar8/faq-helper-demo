import { render, screen } from '@testing-library/react'
import { FaqPage } from './FaqPage'

const expectedQuestions = [
  'What is FAQ Helper?',
  'What does AI-native tool fluency mean?',
  'What are agentic workflows?',
  'Do I need to write code to use these tools?',
  'How should I evaluate AI output?',
]

describe('FaqPage', () => {
  it('renders all 5 FAQ items', () => {
    render(<FaqPage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Frequently asked questions' })).toBeInTheDocument()

    expectedQuestions.forEach((question) => {
      expect(screen.getByRole('button', { name: question })).toBeInTheDocument()
    })

    expect(screen.getAllByRole('button')).toHaveLength(5)
  })
})
