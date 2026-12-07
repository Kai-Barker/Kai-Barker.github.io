import { contact } from '../content/profile'
import { ContactList } from './Hero'
import { Aurora } from './Panel'

export const Footer = () => (
  <footer className="shell">
    <Aurora />
    <div className="wrap">
      <h2>Let’s <span>talk!</span></h2>
      <a className="mail" href={`mailto:${contact.email}`}>{contact.email}</a>
      <ContactList email={false} />
      <small>© 2026 Kai Barker</small>
    </div>
  </footer>
)
