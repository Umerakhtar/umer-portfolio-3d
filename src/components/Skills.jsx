import { Monitor, Network, Server } from 'lucide-react'

const focusAreas = [
  {
    icon: Monitor,
    number: '01',
    title: 'Windows & Desktop Support',
    description:
      'Desktop troubleshooting, Windows configuration, and day-to-day technical support.',
    tags: ['Windows', 'Desktop', 'Troubleshooting'],
  },
  {
    icon: Server,
    number: '02',
    title: 'Systems & Linux Support',
    description:
      'Building practical systems knowledge across Windows environments and Linux fundamentals.',
    tags: ['Systems', 'Linux', 'PowerShell'],
  },
  {
    icon: Network,
    number: '03',
    title: 'Network Troubleshooting',
    description:
      'Working through connectivity issues and learning core network diagnostics.',
    tags: ['TCP/IP', 'DNS', 'Connectivity'],
  },
]

function Skills() {
  return (
    <section id="skills" className="section skills-section" data-reveal>
      <div className="container">
        <div className="section-heading">
          <p className="section-label">WHAT I DO <span>02 / SUPPORT</span></p>
          <h2>Practical help.<br /><em>Thoughtful solutions.</em></h2>
        </div>

        <div className="skills-grid">
          {focusAreas.map(({ icon: Icon, number, title, description, tags }) => (
            <article className="skill-card" key={title}>
              <div className="focus-card-top">
                <span className="focus-icon"><Icon size={20} /></span>
                <span className="focus-number">{number}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="focus-tags">
                {tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
