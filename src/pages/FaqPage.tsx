import { Accordion, type AccordionEntry } from '../components/Accordion'
import styles from './FaqPage.module.css'

const faqItems: AccordionEntry[] = [
  {
    question: 'What is FAQ Helper?',
    answer:
      'FAQ Helper is a small demo app for exploring common questions about modern AI tooling and agentic workflows, with topics aligned to AI-native tool fluency and autonomous task execution.',
  },
  {
    question: 'What does AI-native tool fluency mean?',
    answer:
      'It means using AI-assisted tools effectively in your role—such as coding assistants for multi-file edits, design tools, or rapid prototyping with v0 or Figma AI—and knowing which tool fits each task.',
  },
  {
    question: 'What are agentic workflows?',
    answer:
      'Agentic workflows use AI agents that carry out multi-step tasks with less hand-holding. You set clear goals and boundaries, then decide when to let the agent run and when to step in and correct course.',
  },
  {
    question: 'Do I need to write code to use these tools?',
    answer:
      'Not always. Operations and other roles can use Copilot and built-in AI features in everyday apps. Developers often combine assistants with editors and test runners for end-to-end automation.',
  },
  {
    question: 'How should I evaluate AI output?',
    answer:
      'Treat AI suggestions as drafts: verify facts, run tests, and check security and compliance. Strong literacy means knowing when output is good enough to ship and when it needs human review.',
  },
]

export function FaqPage() {
  return (
    <article className={styles.page}>
      <header className={styles.hero}>
        <h1>Frequently asked questions</h1>
        <p className={styles.intro}>
          Quick answers about AI tooling and agentic workflows in this demo app.
        </p>
      </header>
      <section className={styles.content} aria-label="FAQ list">
        <Accordion items={faqItems} />
      </section>
    </article>
  )
}
