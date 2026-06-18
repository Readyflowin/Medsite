import { Link } from 'react-router-dom'

import { buttonVariants } from '../components/ui/buttonVariants'
import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'

export function NotFoundPage() {
  return (
    <Section>
      <Container>
        <p className="text-sm font-semibold uppercase text-accent">
          404
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-foreground">
          Page not found
        </h1>
        <p className="mt-4 text-lg text-muted">
          The page you are looking for does not exist.
        </p>
        <Link to="/" className={buttonVariants({ className: 'mt-8' })}>
          Back home
        </Link>
      </Container>
    </Section>
  )
}
