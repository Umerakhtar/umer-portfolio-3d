const experiences = [
  {
    date: '2025 — Present',
    title: 'OSO / Medical Representative',
    company: 'Barrett Hodgson',
    description:
      'Professional experience involving communication, relationship management, organization, product knowledge, problem solving, and working with healthcare professionals.',
  },
  {
    date: '2022 — 2025',
    title: 'Medical Representative',
    company: 'Genix Pharma',
    description:
      'Developed strong communication, customer service, organizational and problem-solving skills through professional field experience.',
  },
]

function Experience() {
  return (
    <section id="experience" className="section section-alt" data-reveal>

      <div className="container">

        <div className="section-heading">
          <p className="section-label">EXPERIENCE</p>
          <h2>Professional experience.</h2>
        </div>

        <div className="timeline">
          {experiences.map(({ date, title, company, description }) => (
            <div className="timeline-item" key={title}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">{date}</span>
                <h3>{title}</h3>
                <p className="company">{company}</p>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  )
}

export default Experience