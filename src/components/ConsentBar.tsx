import { choose, useConsent } from '../consent'
import Link from './Link'

// Small bar at the bottom for visitors in Europe: may Google Analytics count this visit? (src/consent.ts)
// Both buttons look the same on purpose: declining must be as easy as accepting.
export default function ConsentBar() {
  if (useConsent() !== 'ask') return null
  return (
    <section className="consent" aria-label="Cookie choice">
      <p>
        Can I use Google Analytics cookies to see which pages people read?{' '}
        <Link to="/privacy/">Privacy</Link>
      </p>
      <div className="consent-buttons">
        <button type="button" onClick={() => choose('denied')}>Decline</button>
        <button type="button" onClick={() => choose('granted')}>Accept</button>
      </div>
    </section>
  )
}
