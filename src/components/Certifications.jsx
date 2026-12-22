import { Award, GraduationCap } from 'lucide-react'

const certifications = [
  {
    icon: Award,
    title: 'Google IT Support Professional Certificate',
    description: 'Coursera · Completed January 2026',
  },
  {
    icon: GraduationCap,
    title: 'Intermediate in Computer Science (ICS)',
    description: 'Computer Science background',
  },
  {
    icon: GraduationCap,
    title: 'B.Com',
    description: 'Allama Iqbal Open University · In Progress',
  },
]

function Certifications() {
  return (
    <section id="certifications" className="section" data-reveal>

      <div className="container">

        <div className="section-heading">
          <p className="section-label">EDUCATION & CERTIFICATIONS</p>
          <h2>Always learning.</h2>
        </div>

        <div className="certifications">
          {certifications.map(({ icon: Icon, title, description }) => (
            <div className="certification" key={title}>
              <Icon size={25} />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  )
}

export default Certifications