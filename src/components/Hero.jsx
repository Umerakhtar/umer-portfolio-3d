import { useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Activity,
  Cable,
  CircleHelp,
  HardDrive,
  Monitor,
  Network,
  Terminal,
  Wifi,
} from 'lucide-react'

const supportTopics = [
  {
    label: 'Desktop Support',
    icon: Monitor,
    detail: 'Practical Windows and desktop troubleshooting.',
  },
  {
    label: 'Networking',
    icon: Network,
    detail: 'Connectivity, DNS and network diagnostics.',
  },
  {
    label: 'Linux Support',
    icon: Terminal,
    detail: 'Linux fundamentals and command-line support.',
  },
  {
    label: 'Help Desk',
    icon: CircleHelp,
    detail: 'Clear communication and user-focused support.',
  },
  {
    label: 'PowerShell',
    icon: Cable,
    detail: 'PowerShell tools for everyday support tasks.',
  },
]

function Hero() {
  const [activeTopic, setActiveTopic] = useState('')

  function handlePointerMove(event) {
    if (
      event.pointerType === 'touch' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5

    event.currentTarget.style.setProperty('--tilt-x', `${x * 5}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${y * -4}deg`)
  }

  function resetPointer(event) {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="hero-kicker">
            <span className="status-dot" />
            SUPPORTING PEOPLE THROUGH TECHNOLOGY
          </div>

          <p className="hero-label">IT SUPPORT SPECIALIST</p>
          <h1>UMER AKHTAR</h1>
          <h2>Desktop Support <span>|</span> Technical Support</h2>
          <p className="hero-description">
            Keeping systems running. Solving problems. Supporting people.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button primary-button">
              Explore my work <ArrowDown size={17} />
            </a>
            <a href="#contact" className="button secondary-button">
              Get in touch <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="hero-footnote">
            <span className="footnote-line" />
            Windows <span>·</span> Linux <span>·</span> Networking
          </div>
        </div>

        <div className="hero-visual">
          <div
            className="workstation-stage"
            onPointerMove={handlePointerMove}
            onPointerLeave={resetPointer}
          >
            <div className="workstation-glow" />
            <div className="floor-grid" />

            <div className="profile-orbit" aria-label="Profile placeholder: UA">
              <span className="profile-orbit-ring" />
              <span className="profile-initials">UA</span>
              <span className="profile-caption">IT SUPPORT</span>
            </div>

            <div className="floating-topics" aria-label="Support specialties">
              {supportTopics.map(({ label, icon: Icon }, index) => (
                <div className={`topic-wrap topic-${index + 1}`} key={label}>
                  <button
                    className={`topic-chip${activeTopic === label ? ' is-active' : ''}`}
                    type="button"
                    aria-expanded={activeTopic === label}
                    onClick={() => setActiveTopic(activeTopic === label ? '' : label)}
                  >
                    <Icon size={15} strokeWidth={1.8} />
                    {label}
                  </button>
                  {activeTopic === label && (
                    <span className="topic-tooltip" role="status">
                      {supportTopics.find((topic) => topic.label === label).detail}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="monitor-assembly">
              <div className="monitor-shell">
                <div className="monitor-screen">
                  <div className="dashboard">
                    <div className="dashboard-sidebar">
                      <div className="dashboard-mark"><span>UA</span></div>
                      <span className="sidebar-indicator active"><Monitor size={15} /></span>
                      <span className="sidebar-indicator"><Activity size={15} /></span>
                      <span className="sidebar-indicator"><HardDrive size={15} /></span>
                      <span className="sidebar-indicator"><Wifi size={15} /></span>
                    </div>

                    <div className="dashboard-main">
                      <div className="dashboard-topbar">
                        <div className="dashboard-breadcrumb">
                          <span>SUPPORT DESK</span><i>/</i> OVERVIEW
                        </div>
                        <span className="dashboard-live"><b /> LIVE</span>
                      </div>

                      <div className="dashboard-welcome">
                        <div>
                          <span className="dashboard-eyebrow">PERSONAL WORKSPACE</span>
                          <h3>UMER&apos;S SUPPORT DESK</h3>
                        </div>
                        <span className="dashboard-date">SYSTEM 01</span>
                      </div>

                      <div className="online-panel">
                        <div className="online-icon"><Activity size={17} /></div>
                        <div className="online-copy">
                          <span>SYSTEM STATUS</span>
                          <strong>SYSTEM ONLINE</strong>
                        </div>
                        <span className="online-wave"><i /><i /><i /><i /><i /><i /><i /></span>
                      </div>

                      <div className="dashboard-cards">
                        <div className="dash-card system-card">
                          <div className="dash-card-heading"><Monitor size={14} /> SYSTEM INFO</div>
                          <div className="system-spec"><span>PLATFORM</span><strong>Windows</strong></div>
                          <div className="system-spec"><span>SUPPORT</span><strong>Desktop</strong></div>
                          <div className="system-spec"><span>ENVIRONMENT</span><strong>Workstation</strong></div>
                        </div>
                        <div className="dash-card network-card">
                          <div className="dash-card-heading"><Wifi size={14} /> NETWORK</div>
                          <div className="network-visual"><span /><span /><span /><span /></div>
                          <strong className="network-state">Connected</strong>
                          <span className="network-subtitle">NETWORK STATUS</span>
                        </div>
                        <div className="dash-card activity-card">
                          <div className="dash-card-heading"><Activity size={14} /> SUPPORT ACTIVITY</div>
                          <div className="activity-row"><i /><span>Desktop support</span><b>READY</b></div>
                          <div className="activity-row"><i className="activity-cyan" /><span>Network checks</span><b>READY</b></div>
                          <div className="activity-row"><i className="activity-violet" /><span>System tools</span><b>READY</b></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="monitor-bezel"><span className="monitor-power" /></div>
              </div>
              <div className="monitor-neck" />
              <div className="monitor-base" />
            </div>

            <div className="desk-surface" />
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll to About me">
        <span>SCROLL TO EXPLORE</span><ArrowDown size={14} />
      </a>
    </section>
  )
}

export default Hero
