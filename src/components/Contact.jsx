import { Mail, ArrowUpRight } from 'lucide-react'
import socialLinks from '../socialLinks'

function Contact() {
  return (
    <section id="contact" className="contact-section" data-reveal>

      <div className="container contact-container">

        <p className="section-label">CONTACT <span>05 / SAY HELLO</span></p>

        <h2>Let's connect.</h2>

        <p>
          I'm interested in IT Support, Help Desk and Desktop Support
          opportunities. Feel free to connect with me or explore my work.
        </p>

        <div className="contact-links">

          {socialLinks.map(({ href, label, icon: Icon }) => (
            <a
              href={href}
              key={href}
              target="_blank"
              rel="noreferrer"
              className="contact-button"
            >
              <Icon size={20} />
              {label}
              <ArrowUpRight size={17} />
            </a>
          ))}

          <a
            href="mailto:umerakhter.286@gmail.com"
            className="contact-button"
          >
            <Mail size={20} />
            Email
            <ArrowUpRight size={17} />
          </a>

        </div>

      </div>

    </section>
  )
}

export default Contact