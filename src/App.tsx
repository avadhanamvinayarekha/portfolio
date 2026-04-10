type Project = {
  title: string
  type: string
  description: string
  tags: string[]
  links?: Array<{ label: string; href: string }>
  tone: 'design' | 'ai' | 'civic' | 'community'
}

const projects: Project[] = [
  {
    title: 'TooFoody',
    type: 'UI/UX Design',
    description:
      'A food-ordering landing page with bold visuals and a clear conversion flow.',
    tags: ['Figma', 'Landing Page', 'Visual Design'],
    links: [
      {
        label: 'Figma',
        href: 'https://www.figma.com/design/9W7d1GwnHtsC4ujXNyFa3l/toofoody?node-id=0-1&p=f&t=E84w9wAnL1bxAsyw-0',
      },
    ],
    tone: 'design',
  },
  {
    title: 'Model Arena',
    type: 'Full Stack Product',
    description:
      'A local LLM evaluation platform with repository analysis and a clean comparison dashboard.',
    tags: ['Python', 'Streamlit', 'Docker'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Manikatlantis/Local-LLM-Dashboard',
      },
    ],
    tone: 'ai',
  },
  {
    title: 'P.A.P.I',
    type: 'Civic Tech',
    description:
      'A civic tech project that turns LiDAR analysis into a readable ADA hazard map.',
    tags: ['React', 'MapLibre', 'Python'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Manikatlantis/BU_Spark_Hackathon_2026',
      },
    ],
    tone: 'civic',
  },
  {
    title: 'RescueRun',
    type: 'Community Platform',
    description:
      'A mutual aid app for urgent requests, triage, and local coordination.',
    tags: ['React', 'FastAPI', 'Gemini API'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Vaibhav-Thalanki/RescueRun',
      },
    ],
    tone: 'community',
  },
]

const skillGroups = [
  {
    title: 'Design',
    items: ['UI Design', 'Wireframes', 'User Flows', 'Design Systems', 'Figma', 'Responsive Layouts'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
  },
  {
    title: 'Backend',
    items: ['FastAPI', 'Node.js', 'Express', 'REST APIs', 'MongoDB', 'PostgreSQL'],
  },
  {
    title: 'AI + Tools',
    items: ['Claude API', 'Gemini API', 'MCP', 'Docker', 'Git', 'Streamlit'],
  },
]

const experience = [
  {
    role: 'Software Development Engineer',
    company: 'Accenture Private Limited',
    period: '2021 – 2024',
    description: 'Built and shipped production web products with React, Next.js, TypeScript, and Node.js.',
  },
  {
    role: 'AI & Machine Learning Intern',
    company: 'IBM SkillsBuild · Edunet Foundation',
    period: '2025',
    description: 'Worked on ML pipelines, model evaluation, and data visualization with Python.',
  },
]

function ProjectPreview({ tone }: { tone: Project['tone'] }) {
  if (tone === 'design') {
    return (
      <div className="project-preview project-preview--design" aria-hidden="true">
        <div className="food-ui">
          <div className="food-ui__hero">
            <div className="food-ui__copy">
              <span className="food-ui__eyebrow" />
              <span className="food-ui__title" />
              <span className="food-ui__line" />
            </div>
            <div className="food-ui__dish" />
          </div>
          <div className="food-ui__offer" />
          <div className="food-ui__cards">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    )
  }

  if (tone === 'ai') {
    return (
      <div className="project-preview project-preview--ai" aria-hidden="true">
        <div className="dashboard-bars">
          <span className="dashboard-bars__bar dashboard-bars__bar--lg" />
          <span className="dashboard-bars__bar dashboard-bars__bar--md" />
          <span className="dashboard-bars__bar dashboard-bars__bar--sm" />
        </div>
        <div className="dashboard-panel">
          <span />
          <span />
          <span />
        </div>
      </div>
    )
  }

  if (tone === 'civic') {
    return (
      <div className="project-preview project-preview--civic" aria-hidden="true">
        <div className="map-grid" />
        <div className="map-route map-route--one" />
        <div className="map-route map-route--two" />
        <span className="map-dot map-dot--high" />
        <span className="map-dot map-dot--mid" />
        <span className="map-dot map-dot--low" />
      </div>
    )
  }

  return (
    <div className="project-preview project-preview--community" aria-hidden="true">
      <div className="community-map" />
      <div className="community-card">
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#work">
        Skip to work
      </a>

      <div className="site">
        <header className="site-header">
          <a className="site-logo" href="#top" aria-label="Go to top">
            VR
          </a>

          <nav className="site-nav" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <main id="top">
          <section className="hero" id="about">
            <div className="hero__content">
              <p className="hero__intro">I am</p>
              <h1 className="hero__name">Vinaya Rekha</h1>
              <p className="hero__role">Full Stack Developer and UI/UX Designer</p>
              <p className="hero__text">
                I design and build clean, user-friendly digital experiences.
              </p>

              <div className="hero__actions">
                <a className="button button--primary" href="#work">
                  View Work
                </a>
                <a
                  className="button button--secondary"
                  href="/AVADHANAM-VINAYA-REKHA-Resume.pdf"
                  download
                >
                  Resume
                </a>
              </div>
            </div>

            <aside className="profile-card">
              <div className="profile-card__row">
                <span>Location</span>
                <strong>Boston, MA</strong>
              </div>
              <div className="profile-card__row">
                <span>Education</span>
                <strong>Northeastern University</strong>
              </div>
              <div className="profile-card__row">
                <span>Focus</span>
                <strong>Full Stack + UI/UX</strong>
              </div>
              <div className="profile-card__row">
                <span>Core Tools</span>
                <strong>React, Next.js, Figma</strong>
              </div>
            </aside>
          </section>

          <section className="section section--about">
            <div className="section-heading">
              <h2>I like simple, useful products.</h2>
            </div>

            <div className="about-grid">
              <article className="about-card">
                <h3>Design with structure</h3>
                <p>Clear layouts, strong hierarchy, and thoughtful details.</p>
              </article>
              <article className="about-card">
                <h3>Build end to end</h3>
                <p>I take ideas from design to production across the full stack.</p>
              </article>
              <article className="about-card">
                <h3>Think about people first</h3>
                <p>I care about accessibility, responsiveness, and ease of use.</p>
              </article>
            </div>
          </section>

          <section className="section" id="work">
            <div className="section-heading">
              <h2>Recent work.</h2>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <ProjectPreview tone={project.tone} />
                  <div className="project-card__body">
                    <div className="project-card__meta">
                      <span>{project.type}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.links?.length ? (
                      <div className="link-row">
                        {project.links.map((link) => (
                          <a href={link.href} key={link.href} target="_blank" rel="noreferrer">
                            {link.label}
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <h2>Tools I use.</h2>
            </div>

            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="tag-row">
                    {group.items.map((item) => (
                      <span className="tag tag--soft" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section" id="experience">
            <div className="section-heading">
              <h2>Where I&apos;ve worked.</h2>
            </div>

            <div className="experience-grid">
              {experience.map((item) => (
                <article className="experience-card" key={`${item.company}-${item.role}`}>
                  <div className="experience-card__meta">
                    <span>{item.company}</span>
                    <span>{item.period}</span>
                  </div>
                  <h3>{item.role}</h3>
                  <p>{item.description}</p>
                </article>
              ))}

              <article className="experience-card experience-card--education">
                <div className="experience-card__meta">
                  <span>Northeastern University</span>
                  <span>2025 – 2027</span>
                </div>
                <h3>M.S. in Information Systems</h3>
                <p>Graduate study focused on application development, algorithms, and generative AI.</p>
              </article>
            </div>
          </section>

          <section className="section" id="contact">
            <div className="contact-card">
              <div>
                <h2>Get in touch.</h2>
                <p className="contact-card__text">Email, LinkedIn, or GitHub.</p>
              </div>

              <div className="contact-links">
                <a className="button button--primary" href="mailto:lnu.ava@northeastern.edu">
                  Email
                </a>
                <a
                  className="button button--secondary"
                  href="https://linkedin.com/in/avadhanamvinayarekha/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  className="button button--secondary"
                  href="https://github.com/avadhanamvinayarekha"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
