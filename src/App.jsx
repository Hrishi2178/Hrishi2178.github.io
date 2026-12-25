import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Code2,
  Mail,
  Menu,
  X,
} from 'lucide-react'
import './App.css'

const projects = [
  {
    number: '01',
    title: 'Clinic & Appointment Platforms',
    type: 'Two live client solutions',
    description:
      'Full-stack scheduling systems that help medical practitioners manage availability, patient queues, consultations, and daily operations.',
    highlights: ['Real-time slot booking', 'Double-booking prevention', 'Doctor & admin dashboards'],
    stack: ['Next.js', 'React', 'Node.js', 'MongoDB'],
  },
  {
    number: '02',
    title: 'Digital Outreach Platform',
    type: 'NGO client solution',
    description:
      'A responsive community platform for initiatives, events, volunteer registration, and secure contact and donation inquiries.',
    highlights: ['Volunteer workflows', 'Event showcases', 'Secure inquiries'],
    stack: ['React', 'Tailwind', 'Express', 'REST APIs'],
    link: 'https://www.syedhazrathshahfoundation.com/',
  },
  {
    number: '03',
    title: 'HackFusion',
    type: 'National-level hackathon',
    description:
      'Contributed to the HackFusion event websites for Editions 2.0, 3.0, and 4.0, supporting registrations and live updates for 700+ participants across India.',
    highlights: ['700+ participants', 'Registration flows', 'Live event updates'],
    stack: ['Next.js', 'React', 'Node.js', 'MongoDB'],
    link: 'https://hackfusion.in',
  },
  {
    number: '04',
    title: 'FundFlow',
    type: 'MIT Pune Hackathon',
    description:
      'Built a structured financial tracking MVP with validated REST APIs and a clear, dependable data flow.',
    highlights: ['FastAPI services', 'Pydantic validation', 'Structured finance data'],
    stack: ['FastAPI', 'PostgreSQL', 'React', 'Pydantic'],
  },
]

const skills = [
  'Java',
  'Python',
  'JavaScript',
  'C',
  'C++',
  'SQL',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'FastAPI',
  'PostgreSQL',
  'MongoDB',
  'LangChain',
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.12 },
    )

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top" aria-label="Go to top">
          <span>HK</span>
          <b>Hrishikesh Karale</b>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="/Hrishikesh-Karale-Resume.pdf" target="_blank" rel="noreferrer" onClick={closeMenu}>Resume</a>
          <a className="nav-contact" href="mailto:karalehrishikesh@gmail.com" onClick={closeMenu}>
            Let&apos;s talk <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>

      <section className="hero-section" id="top">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span /> Available for opportunities</p>
          <h1>
            I build <em>digital products</em> that work beautifully.
          </h1>
          <p className="hero-summary">
            Full-stack developer from Nanded, India — creating scalable web experiences,
            solving real problems, and leading communities through technology.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#work">
              Explore my work <ArrowDownRight size={18} />
            </a>
            <a className="text-button" href="mailto:karalehrishikesh@gmail.com">
              <Mail size={17} /> Email me
            </a>
            <a className="text-button" href="/Hrishikesh-Karale-Resume.pdf" download>
              Download resume <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="hero-art reveal" aria-label="Hrishikesh Karale developer profile">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="profile-card">
            <div className="profile-top">
              <span>Based in</span>
              <strong>Maharashtra, IN</strong>
            </div>
            <div className="monogram">HK</div>
            <div className="profile-bottom">
              <span>Full-stack developer</span>
              <Code2 size={18} />
            </div>
          </div>
          <div className="floating-tag tag-dsa"><b>200+</b><span>DSA problems</span></div>
          <div className="floating-tag tag-cgpa"><b>8.74</b><span>CGPA</span></div>
        </div>
      </section>

      <section className="ticker" aria-label="Skills">
        <div className="ticker-track">
          {[...skills, ...skills].map((skill, index) => (
            <span key={`${skill}-${index}`}><b>{skill}</b><i /></span>
          ))}
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-heading reveal">
          <p className="section-index">01 / EXPERIENCE</p>
          <h2>Building, learning,<br />and <em>leading.</em></h2>
        </div>

        <div className="experience-grid">
          <article className="experience-card reveal">
            <div className="card-meta">
              <span className="role-label">Internship</span>
              <span>Remote / Hybrid</span>
            </div>
            <h3>Beestack</h3>
            <p className="role">Web Development Intern</p>
            <ul>
              <li>Built responsive applications with Next.js and React using server-side rendering for better performance and SEO.</li>
              <li>Created mobile-first interfaces with Tailwind CSS using modern UX principles.</li>
              <li>Integrated REST APIs with reliable data fetching, state synchronization, and client-side error handling.</li>
            </ul>
          </article>

          <article className="community-card reveal">
            <div className="community-mark">VP</div>
            <div>
              <p className="role-label">Leadership</p>
              <h3>SWAG × GDG</h3>
              <p>Vice President</p>
              <div className="community-stat">
                <b>1,000+</b>
                <span>student developers</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading work-heading reveal">
          <p className="section-index">02 / SELECTED WORK</p>
          <h2>Projects with<br /><em>purpose.</em></h2>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card reveal" key={project.title}>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-highlights">
                  {project.highlights.map((highlight) => <span key={highlight}>{highlight}</span>)}
                </div>
              </div>
              <div className="project-side">
                <div className="project-stack">
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}>
                    View live <ArrowUpRight size={17} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-visual reveal">
          <div className="year-block">
            <span>Student</span>
            <strong>2028</strong>
            <p>expected graduation</p>
          </div>
          <div className="degree-block">
            <CalendarDays size={22} />
            <p>B.Tech Information Technology</p>
            <strong>SGGSIE&amp;T, Nanded</strong>
          </div>
        </div>

        <div className="about-copy reveal">
          <p className="section-index">03 / ABOUT</p>
          <h2>Engineer by craft.<br /><em>Community</em> by choice.</h2>
          <p>
            I combine strong engineering fundamentals with a builder&apos;s mindset — from
            APIs and databases to interfaces people enjoy using. Beyond code, I organize
            technical events, mentor student developers, and help teams turn ambitious ideas
            into working products.
          </p>
          <div className="achievements">
            <div><strong>200+</strong><span>DSA problems solved</span></div>
            <div><strong>700+</strong><span>HackFusion participants</span></div>
            <div><strong>3</strong><span>hackathons competed</span></div>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-heading reveal">
          <p>Have a project in mind?</p>
          <h2>Let&apos;s build something<br /><em>worth remembering.</em></h2>
        </div>
        <div className="footer-bottom">
          <a className="footer-email" href="mailto:karalehrishikesh@gmail.com">
            karalehrishikesh@gmail.com <ArrowUpRight size={20} />
          </a>
          <div className="social-links">
            <a href="https://github.com/hrishi2178" target="_blank" rel="noreferrer" aria-label="GitHub">
              <b>GH</b>
            </a>
            <a href="https://linkedin.com/in/hrishikesh-vinod-karale-9ab56330" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <b>in</b>
            </a>
          </div>
        </div>
        <p className="copyright">© 2026 Hrishikesh Karale</p>
      </footer>
    </main>
  )
}

export default App
