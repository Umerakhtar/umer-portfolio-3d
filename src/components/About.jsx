import { ArrowDownRight, Headset, MessageSquareText, ScanSearch } from 'lucide-react'

function About() {
  return (
    <section id="about" className="section" data-reveal>
      <div className="container">
        <div className="section-heading">
          <p className="section-label">ABOUT ME <span>01 / PROFILE</span></p>
          <h2>Support that starts<br />with <em>listening.</em></h2>
        </div>

        <div className="about-layout">
          <div className="about-text">
            <p>
              I&apos;m an aspiring IT Support Specialist with practical
              troubleshooting experience, strong communication skills, and a
              genuine interest in helping people get the most from their
              technology.
            </p>
            <p>
              I&apos;m building my knowledge across Windows, Linux, and
              networking, and enjoy working through technical issues carefully
              and explaining solutions clearly.
            </p>
            <a className="text-link" href="#contact">
              Let&apos;s connect <ArrowDownRight size={17} />
            </a>
          </div>

          <div className="about-principles">
            <article className="principle-card">
              <span className="principle-number">01</span>
              <Headset size={21} />
              <h3>People first</h3>
              <p>Clear, considerate support that keeps the person in focus.</p>
            </article>
            <article className="principle-card">
              <span className="principle-number">02</span>
              <ScanSearch size={21} />
              <h3>Methodical thinking</h3>
              <p>Break down the issue, check the details, and work toward a solution.</p>
            </article>
            <article className="principle-card">
              <span className="principle-number">03</span>
              <MessageSquareText size={21} />
              <h3>Clear communication</h3>
              <p>Make technical information easier to understand and act on.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
