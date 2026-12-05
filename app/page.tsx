import Image from "next/image";
import ProfilePhoto from "./components/profile-photo";
import ProjectGallery from "./components/project-gallery";
import ProjectScreenshot from "./components/project-screenshot";
import ScrollReveal from "./components/scroll-reveal";
import SectionNavigation from "./components/section-navigation";

type Project = {
  number: string;
  title: string;
  category: string;
  image?: string;
  screenshots?: { src: string; alt: string; label: string }[];
  description: string;
  roleLabel: string;
  role: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "D's Sweet Heritage",
    category: "Multi-page website",
    image: "/projects/ds-sweet-heritage.jpg",
    description:
      "A multi-page site for a Filipino kakanin business, with a full-width photo hero, woven-pattern heading, and product cards for Puto Bumbong, Kuchinta, and Biko Special.",
    roleLabel: "My role",
    role: "Designed the UI/UX in Miro and Figma, then built it.",
    technologies: ["HTML", "CSS", "JavaScript", "Figma", "Miro"],
    highlights: [
      "Navigation for Home, Our Kakanin, About Us, and Check Out",
      "Banana-leaf green, gold, and woven textures",
      "Product cards with Details buttons",
    ],
  },
  {
    number: "02",
    title: "Dive",
    category: "Landing page",
    image: "/projects/dive.jpg",
    description:
      'An ocean-blue, glass-style landing page with rounded navigation, a search field, the headline "Together we keep the blue alive," and a Dive Deeper call to action.',
    roleLabel: "Focus",
    role: "Layout, rounded components, and a cohesive blue palette.",
    technologies: [],
    highlights: [
      "Rounded, icon-labelled navigation",
      "Search field paired with a call to action",
      "Translucent panels on a single-color theme",
    ],
  },
  {
    number: "03",
    title: "Regal Time Pieces",
    category: "Landing page",
    image: "/projects/regal-time-pieces.jpg",
    description:
      'A vintage watch landing page with a dark hero photo, script lettering, an "Explore Collection" button, and round seal-style navigation.',
    roleLabel: "Focus",
    role: "A strong visual theme with script and condensed type pairing.",
    technologies: [],
    highlights: [
      "Full-screen image hero",
      "Seal-style navigation buttons",
      "Clear call to action",
    ],
  },
  {
    number: "04",
    title: "Andam Davao",
    category: "Android application",
    screenshots: [
      {
        src: "/projects/andam-davao-home.jpg",
        alt: "Andam Davao home screen with weather and emergency service shortcuts",
        label: "Home",
      },
      {
        src: "/projects/andam-davao-map.jpg",
        alt: "Evacuation map showing Davao centers and map markers",
        label: "Evacuation map",
      },
      {
        src: "/projects/andam-davao-more.jpg",
        alt: "More menu with hotlines, preparedness guides, emergency contacts, and settings",
        label: "More",
      },
    ],
    description:
      "A group project for IPT: an Android emergency preparedness app for Davao City, with evacuation centers, public alerts, emergency contacts, hazard updates, preparedness guides, and notifications.",
    roleLabel: "Built with",
    role: "Kotlin, Jetpack Compose, and Firebase services.",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Firebase Authentication",
      "Cloud Firestore",
      "Firebase Realtime Database",
      "Firebase Cloud Messaging",
    ],
    highlights: [
      "Find evacuation centers and read live public announcements",
      "Manage emergency contacts and favorite evacuation centers",
      "Receive emergency, weather, and evacuation alerts",
    ],
    githubUrl: "https://github.com/daku48/Andam-Davao",
  },
];

const skillGroups = [
  {
    title: "Front-end development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (basic to intermediate)",
      "Responsive web design",
      "Currently learning Next.js",
    ],
  },
  {
    title: "UI/UX design",
    skills: [
      "UI/UX design (entry level)",
      "Wireframing",
      "Prototyping",
      "Figma",
      "Miro",
    ],
  },
  {
    title: "Android development",
    skills: [
      "Kotlin",
      "Jetpack Compose",
      "Firebase Authentication",
      "Cloud Firestore",
      "Firebase Realtime Database",
      "Firebase Cloud Messaging",
    ],
  },
  {
    title: "Back-end development",
    skills: ["Entry level", "Currently learning"],
  },
  {
    title: "Tools",
    skills: [
      "Visual Studio Code",
      "Android Studio",
      "Firebase",
      "Git & GitHub (basic)",
      "Microsoft Word",
      "Excel",
      "PowerPoint",
    ],
  },
  {
    title: "Computer systems",
    skills: [
      "Computer Systems Servicing NC II",
      "Install & configure computer systems",
      "Set up computer networks & servers",
      "Maintain & repair systems",
    ],
  },
];

function ArrowIcon() {
  return (
    <svg
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 10h12m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <header className="site-header">
        <SectionNavigation />
      </header>

      <main id="main" tabIndex={-1}>
        <section id="home" className="hero-section" aria-labelledby="hero-title">
          <div className="hero-inner page-wrap">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">
                <span className="eyebrow-mark" aria-hidden="true" />
                Davao City <span aria-hidden="true">/</span> Philippines
              </p>
              <h1 id="hero-title">
                Aspiring front-end developer
                <span className="hero-title-accent"> &amp; UI/UX designer.</span>
              </h1>
              <p className="hero-role">
                Dirke Angeles <span aria-hidden="true">·</span> Holy Cross of
                Davao College
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  See my projects <ArrowIcon />
                </a>
                <a className="button button-secondary" href="#about">
                  Get to know me
                </a>
              </div>
              <div className="hero-meta" aria-label="Portfolio overview">
                <p>
                  <span>Currently studying</span>
                  <strong>Information Technology</strong>
                </p>
                <p>
                  <span>Selected work</span>
                  <strong>Web &amp; Android</strong>
                </p>
              </div>
            </div>

            <aside className="hero-art">
              <span className="hero-art-rule" aria-hidden="true" />
              <ProfilePhoto />
              <span className="hero-art-index" aria-hidden="true">
                DA / 01
              </span>
            </aside>
          </div>
          <a className="hero-scroll-link" href="#about">
            Scroll to about <span aria-hidden="true">↓</span>
          </a>
        </section>

        <div className="statement-band" aria-label="Design, build, refine">
          <div
            className="statement-band-inner page-wrap"
            data-scroll-reveal="slide"
          >
            <span>Design</span>
            <span aria-hidden="true">/</span>
            <span>Build</span>
            <span aria-hidden="true">/</span>
            <span>Refine</span>
            <span className="statement-band-note">A process I use to learn</span>
          </div>
        </div>

        <section id="about" className="section about-section" aria-labelledby="about-title">
          <div className="page-wrap">
            <div className="section-heading">
              <p className="eyebrow">01 / About</p>
              <h2 id="about-title" data-scroll-reveal="clip">
                A student who learns by making.
              </h2>
              <p className="section-intro">
                I study Information Technology at Holy Cross of Davao College
                and build projects to put my coursework into practice.
              </p>
            </div>

            <div className="about-grid">
              <article className="about-card about-card-primary">
                <span className="about-card-index" aria-hidden="true">
                  01
                </span>
                <h3>Education</h3>
                <p>
                  I&apos;m in my second year of the BSIT program at Holy Cross
                  of Davao College. My coursework includes web development,
                  human-computer interaction, programming, and UI/UX.
                </p>
                <p>
                  I completed Senior High School in Computer Systems Servicing
                  at F. Bustamante National High School from 2023 to 2025.
                </p>
              </article>
              <article className="about-card">
                <span className="about-card-index" aria-hidden="true">
                  02
                </span>
                <h3>What I&apos;m learning</h3>
                <p>
                  I focus on front-end development, turning designs into
                  responsive pages. I&apos;m building entry-level UI/UX skills
                  through wireframes and prototypes, and learning back-end
                  development.
                </p>
              </article>
              <article className="about-card">
                <span className="about-card-index" aria-hidden="true">
                  03
                </span>
                <h3>How I work</h3>
                <p>
                  I plan the layout first, then code and refine it. I aim for
                  clean layouts, consistent branding, and simple navigation.
                </p>
              </article>
              <article className="about-card about-card-note">
                <p>
                  I want to strengthen my front-end and design skills, deepen
                  my JavaScript knowledge, and add back-end skills so I can
                  build complete web applications. I&apos;m open to learning
                  on real team projects.
                </p>
                <span>Dirke Angeles / Davao City</span>
              </article>
            </div>
          </div>
        </section>

        <section id="skills" className="section skills-section" aria-labelledby="skills-title">
          <div className="page-wrap">
            <div className="section-heading section-heading-row">
              <div>
                <p className="eyebrow">02 / Skills</p>
                <h2 id="skills-title" data-scroll-reveal="clip">
                  Tools I&apos;m learning and using.
                </h2>
              </div>
              <p className="section-intro">
                These skills reflect my resume, coursework, and projects. My
                experience is still developing.
              </p>
            </div>

            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-card" key={group.title}>
                  <div className="skill-card-heading">
                    <span aria-hidden="true">{`0${index + 1}`}</span>
                    <h3>{group.title}</h3>
                  </div>
                  <ul className="skill-list">
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section projects-section" aria-labelledby="projects-title">
          <div className="page-wrap">
            <div className="section-heading section-heading-row">
              <div>
                <p className="eyebrow">03 / Selected work</p>
                <h2 id="projects-title" data-scroll-reveal="clip">
                  Projects from web to Android.
                </h2>
              </div>
              <p className="section-intro">
                Four projects across websites and Android, including an
                emergency preparedness app for Davao City.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project, index) => {
                const previewHref =
                  project.image ?? project.screenshots?.[0]?.src;

                return (
                  <article
                    className={`project-card${index === 0 ? " project-card-featured" : ""}${project.screenshots ? " project-card-android" : ""}`}
                    key={project.number}
                  >
                    {project.screenshots ? (
                      <ProjectGallery
                        images={project.screenshots}
                        title={project.title}
                      />
                    ) : project.image ? (
                      <ProjectScreenshot
                        src={project.image}
                        alt={`${project.title} website screenshot`}
                        title={project.title}
                      />
                    ) : null}

                    <div className="project-details">
                      <div className="project-kicker">
                        <span>{project.number}</span>
                        <span>{project.category}</span>
                      </div>
                      <h3>{project.title}</h3>
                      <p className="project-description">{project.description}</p>
                      <p className="project-role">
                        <strong>{project.roleLabel}:</strong> {project.role}
                      </p>
                      {project.technologies.length > 0 && (
                        <ul
                          className="project-tags"
                          aria-label={`${project.title} technologies`}
                        >
                          {project.technologies.map((technology) => (
                            <li key={technology}>{technology}</li>
                          ))}
                        </ul>
                      )}
                      <ul className="project-highlights">
                        {project.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                      <div className="project-actions">
                        {previewHref && (
                          <a
                            className="text-link"
                            href={previewHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} project preview in a new tab`}
                          >
                            View project preview <ArrowIcon />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            className="text-link"
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View on GitHub <ArrowIcon />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="resume"
          className="section resume-section"
          aria-labelledby="resume-title"
        >
          <div className="page-wrap">
            <div className="section-heading">
              <p className="eyebrow">04 / Resume &amp; education</p>
              <h2 id="resume-title" data-scroll-reveal="clip">
                Education and credentials.
              </h2>
              <p className="section-intro">
                My resume includes my education, project experience, and
                technical skills.
              </p>
            </div>

            <div className="resume-layout">
              <a
                className="resume-preview"
                href="/resume/dirke-angeles-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Dirke Angeles's resume PDF in a new tab"
              >
                <Image
                  src="/resume/dirke-angeles-resume.png"
                  alt="Preview of Dirke Angeles's resume"
                  fill
                  data-scroll-reveal="media"
                  sizes="(max-width: 760px) 100vw, 48vw"
                />
                <span className="resume-preview-label">Resume / PDF</span>
              </a>

              <div className="resume-content">
                <article className="resume-block">
                  <p className="resume-date">2025 - Present</p>
                  <h3>Bachelor of Science in Information Technology</h3>
                  <p>Holy Cross of Davao College</p>
                  <ul>
                    <li>Second-year college student</li>
                    <li>
                      Relevant coursework: Web Development, Human-Computer
                      Interaction, Programming, UI/UX Design
                    </li>
                  </ul>
                </article>
                <article className="resume-block">
                  <p className="resume-date">2023 - 2025</p>
                  <h3>Senior High School - CSS</h3>
                  <p>F. Bustamante National High School</p>
                </article>
                <article className="resume-block resume-block-credential">
                  <p className="resume-date">Credential</p>
                  <h3>Computer Systems Servicing NC II</h3>
                  <p>Computer systems installation, networking, and maintenance.</p>
                </article>
                <div className="resume-actions">
                  <a
                    className="button button-primary"
                    href="/resume/dirke-angeles-resume.pdf"
                    download="Dirke-Angeles-Resume.pdf"
                  >
                    Download resume <ArrowIcon />
                  </a>
                  <a
                    className="button button-secondary"
                    href="/resume/dirke-angeles-resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open resume
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="section contact-section"
          aria-labelledby="contact-title"
        >
          <div className="page-wrap">
            <div className="contact-heading">
              <p className="eyebrow">05 / Contact</p>
              <h2 id="contact-title" data-scroll-reveal="clip">
                Let&apos;s talk about what you&apos;re building.
              </h2>
              <p>
                I&apos;m happy to hear about learning opportunities,
                collaborations, and feedback on my work.
              </p>
              <a
                className="button button-light"
                href="mailto:dirkeangeles05@gmail.com"
              >
                Email Dirke <ArrowIcon />
              </a>
            </div>

            <div className="contact-links">
              <a href="mailto:dirkeangeles05@gmail.com">
                <span>Email</span>
                <strong>dirkeangeles05@gmail.com</strong>
                <ArrowIcon />
              </a>
              <a
                href="https://github.com/daku48"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>GitHub</span>
                <strong>daku48</strong>
                <ArrowIcon />
              </a>
              <div>
                <span>Location</span>
                <strong>Davao City, Philippines</strong>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-wrap">
          <a className="footer-brand" href="#home">
            Dirke <span>Angeles</span>
          </a>
          <p>© 2026 Dirke Romaine D. Angeles</p>
          <a className="footer-top-link" href="#home">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}
