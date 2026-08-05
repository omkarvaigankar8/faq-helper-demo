import { Link } from 'react-router-dom'

const topics = [
  {
    title: 'AI-Native Tool Fluency',
    description:
      'Uses AI-native tools for your role whether thats coding assistants for multi-file editing, design tools, or prototype apps for UI scaffolding. Can quickly turn ideas into working demos using tools like v0, Claude ArteFacts, or Figma AI. For Operations staff this may be Copilot, and other AI features within core applications used for the role or the department.',
  },
  {
    title: 'Agentic Workflow Literacy',
    description:
      'Used or using AI "agents" that work thought multi-step tasks autonotmously — for code generation, testing, content creation or other tasks. Knows how to set clear goals and boundary so agents stay on track. Confident in judging when to let agents run and when to step into course-correct.',
  },
] as const

export function HomePage() {
  return (
    <article className="home">
      <header className="home-hero">
        <h1>FAQ Helper</h1>
        <p className="home-theme">
          Modern AI tooling and autonomous workflows
        </p>
      </header>

      <section className="home-topics" aria-labelledby="topics-heading">
        <h2 id="topics-heading">Topics</h2>
        <ul className="home-topic-list">
          {topics.map((topic) => (
            <li key={topic.title} className="home-topic">
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="home-cta">
        <Link to="/faq" className="home-cta-link">
          View FAQ
        </Link>
      </p>
    </article>
  )
}
