import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Braces,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  LayoutGrid,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Send,
  Sun,
  Terminal,
  Trophy,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PortfolioScene } from "@/components/portfolio/PortfolioScene";
import { portfolioData, type PortfolioProject, type ProjectCategory } from "@/data/portfolio";

const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

const projectFilters: Array<"All Projects" | ProjectCategory> = [
  "All Projects",
  "Java",
  "Web Development",
  "Other",
];

const skillIcons = {
  code: Code2,
  braces: Braces,
  terminal: Terminal,
  layout: LayoutGrid,
  brain: BrainCircuit,
} as const;

function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="portfolio-section-heading">
      <p className="portfolio-eyebrow"><span>{index}</span> / FIELD NOTES</p>
      <h2 className="font-portfolio-display">{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

function ProjectArtwork({ project }: { project: PortfolioProject }) {
  return (
    <div className={`portfolio-project-art portfolio-project-art-${project.visual}`} aria-label={`Concept artwork for ${project.title}`}>
      <div className="portfolio-art-chrome">
        <span />
        <span />
        <span />
        <span className="portfolio-art-label">CONCEPT PREVIEW</span>
      </div>
      {project.visual === "records" && (
        <div className="portfolio-records-preview" aria-hidden="true">
          <div className="portfolio-records-heading"><span>STUDENT RECORDS</span><span className="portfolio-records-action" /></div>
          <div className="portfolio-records-columns"><i /><i /><i /><i /></div>
          {[0, 1, 2, 3].map((row) => (
            <div className="portfolio-records-row" key={row}><i /><i /><i /><i /></div>
          ))}
        </div>
      )}
      {project.visual === "calculator" && (
        <div className="portfolio-calculator-preview" aria-hidden="true">
          <div className="portfolio-calculator-display"><span>CALCULATOR</span><strong>12 + 08</strong></div>
          <div className="portfolio-calculator-keys">{["AC", "±", "%", "÷", "7", "8", "9", "×", "4", "5", "6", "−"].map((key) => <i key={key}>{key}</i>)}</div>
        </div>
      )}
      {project.visual === "gallery" && (
        <div className="portfolio-gallery-preview" aria-hidden="true">
          <div className="portfolio-gallery-tile portfolio-gallery-tile-large"><span /></div>
          <div className="portfolio-gallery-tile"><span /></div>
          <div className="portfolio-gallery-tile"><span /></div>
          <div className="portfolio-gallery-tile"><span /></div>
          <div className="portfolio-gallery-tile"><span /></div>
        </div>
      )}
      <span className="portfolio-art-disclaimer">Illustrative artwork · not a project screenshot</span>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All Projects");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [resumeNotice, setResumeNotice] = useState(false);
  const [contactStatus, setContactStatus] = useState("");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("vj-portfolio-theme");
    if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: [0.05, 0.2, 0.45] },
    );
    for (const section of navigation) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  const filteredProjects = useMemo(
    () => filter === "All Projects"
      ? portfolioData.projects
      : portfolioData.projects.filter((project) => project.category === filter),
    [filter],
  );

  const updateTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem("vj-portfolio-theme", nextTheme);
    setTheme(nextTheme);
  };

  const submitContactForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactStatus("This form is not connected to message delivery. Your message was not sent or stored; add a verified email service before using it.");
  };

  const downloadResume = () => {
    setResumeNotice(true);
  };

  const openMenuLink = () => setMenuOpen(false);

  return (
    <div className={`portfolio-shell ${theme === "light" ? "portfolio-light" : ""}`}>
      <header className="portfolio-nav-wrap">
        <nav className="portfolio-nav portfolio-panel" aria-label="Primary navigation">
          <a className="portfolio-brand" href="#home" onClick={openMenuLink} aria-label="Vadde Jhanshi, home">
            <span className="portfolio-brand-mark">VJ</span>
            <span className="portfolio-brand-name">Vadde Jhanshi</span>
          </a>
          <div className="portfolio-nav-links">
            {navigation.map((item) => (
              <a
                className={activeSection === item.id ? "portfolio-nav-link is-active" : "portfolio-nav-link"}
                href={`#${item.id}`}
                key={item.id}
                aria-current={activeSection === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="portfolio-nav-actions">
            <Button
              variant="ghost"
              size="icon"
              className="portfolio-icon-button"
              onClick={updateTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="portfolio-icon-button portfolio-mobile-menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              title={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
          {menuOpen && (
            <div className="portfolio-mobile-menu">
              {navigation.map((item) => (
                <a
                  className={activeSection === item.id ? "portfolio-mobile-link is-active" : "portfolio-mobile-link"}
                  href={`#${item.id}`}
                  key={item.id}
                  onClick={openMenuLink}
                >
                  {item.label}<ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </nav>
      </header>

      <main>
        <section className="portfolio-hero" id="home">
          <div className="portfolio-container portfolio-hero-grid">
            <div className="portfolio-hero-copy">
              <p className="portfolio-kicker"><span className="portfolio-status-dot" /> HELLO, WORLD!</p>
              <h1 className="font-portfolio-display">Hi, I’m <span>{portfolioData.profile.firstName}</span><b>.</b></h1>
              <p className="portfolio-hero-role">Java Developer <span aria-hidden="true">/</span> Software Developer</p>
              <p className="portfolio-hero-intro">{portfolioData.profile.introduction}</p>
              <p className="portfolio-education-line">
                <GraduationCap aria-hidden="true" />
                <span>B.Tech CSE (AI &amp; ML) <i /> Class of {portfolioData.profile.graduationYear}</span>
              </p>
              <div className="portfolio-tech-badges" aria-label="Focus areas">
                {["Java", "Python", "AI & ML", "DSA"].map((skill) => <span key={skill}>{skill}</span>)}
              </div>
              <div className="portfolio-hero-actions">
                <Button asChild className="portfolio-primary-button">
                  <a href="#projects">Explore projects <ArrowRight aria-hidden="true" /></a>
                </Button>
                <Button asChild variant="outline" className="portfolio-outline-button">
                  <a href="#contact">Contact me <ArrowUpRight aria-hidden="true" /></a>
                </Button>
                {portfolioData.links.resumePath ? (
                  <Button asChild variant="ghost" className="portfolio-resume-button">
                    <a href={portfolioData.links.resumePath} download><Download aria-hidden="true" /> Download resume</a>
                  </Button>
                ) : (
                  <Button variant="ghost" className="portfolio-resume-button" onClick={downloadResume}>
                    <Download aria-hidden="true" /> Download resume
                  </Button>
                )}
              </div>
              {resumeNotice && !portfolioData.links.resumePath && (
                <p className="portfolio-inline-note" role="status">A resume PDF has not been provided yet, so there is no file to download.</p>
              )}
              <div className="portfolio-social-row" aria-label="Profile links">
                {portfolioData.links.github ? (
                  <a href={portfolioData.links.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" /> GitHub <ExternalLink aria-hidden="true" /></a>
                ) : <span title="GitHub profile URL not provided"><Github aria-hidden="true" /> GitHub link not added</span>}
                {portfolioData.links.linkedin ? (
                  <a href={portfolioData.links.linkedin} target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /> LinkedIn <ExternalLink aria-hidden="true" /></a>
                ) : <span title="LinkedIn profile URL not provided"><Linkedin aria-hidden="true" /> LinkedIn link not added</span>}
              </div>
            </div>
            <div className="portfolio-hero-art-wrap">
              <div className="portfolio-art-index"><span>VJ / 01</span><span>PERSONAL PORTFOLIO</span></div>
              <PortfolioScene />
              <div className="portfolio-art-legend">
                <span><i className="portfolio-legend-dot portfolio-legend-electric" /> BUILD</span>
                <span><i className="portfolio-legend-dot portfolio-legend-violet" /> LEARN</span>
                <span><i className="portfolio-legend-dot portfolio-legend-mint" /> SOLVE</span>
              </div>
              <div className="portfolio-art-bottom"><span>HUMAN CURIOSITY / DIGITAL CRAFT</span><ArrowDown aria-hidden="true" /></div>
            </div>
          </div>
          <div className="portfolio-hero-foot portfolio-container"><span>01 — DEVELOPER PROFILE</span><span>SCROLL TO EXPLORE <ArrowDown aria-hidden="true" /></span></div>
        </section>

        <section className="portfolio-section portfolio-container" id="about">
          <SectionHeading index="01" title="About me" subtitle="Getting to know the developer behind the code." />
          <div className="portfolio-about-grid">
            <div className="portfolio-about-copy">
              {portfolioData.profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <div className="portfolio-learning-path">
                <div><span>NOW</span><p>Strengthening fundamentals and practicing DSA</p></div>
                <div><span>NEXT</span><p>Building practical projects and solving problems</p></div>
                <div><span>AIM</span><p>Growing as a software developer</p></div>
              </div>
            </div>
            <div className="portfolio-fact-grid">
              <article className="portfolio-fact portfolio-panel"><GraduationCap aria-hidden="true" /><span>Degree</span><strong>B.Tech CSE</strong><small>AI &amp; ML specialization</small></article>
              <article className="portfolio-fact portfolio-panel"><FileText aria-hidden="true" /><span>Graduation year</span><strong>{portfolioData.profile.graduationYear}</strong><small>Class of {portfolioData.profile.graduationYear}</small></article>
              <article className="portfolio-fact portfolio-panel"><Code2 aria-hidden="true" /><span>Primary language</span><strong>Java</strong><small>Also working with Python</small></article>
              <article className="portfolio-fact portfolio-panel"><ArrowRight aria-hidden="true" /><span>Career focus</span><strong>Software development</strong><small>Problem solving &amp; AI/ML</small></article>
            </div>
          </div>
        </section>

        <section className="portfolio-section portfolio-container" id="skills">
          <SectionHeading index="02" title="Technologies I work with" subtitle="My current technical toolkit and areas of learning." />
          <div className="portfolio-skills-grid">
            {portfolioData.skills.map((group, index) => {
              const Icon = skillIcons[group.icon as keyof typeof skillIcons] ?? Code2;
              return (
                <article className={`portfolio-skill-card portfolio-panel portfolio-skill-card-${index + 1}`} key={group.name}>
                  <div className="portfolio-skill-heading"><Icon aria-hidden="true" /><span>0{index + 1}</span></div>
                  <h3>{group.name}</h3>
                  <ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                </article>
              );
            })}
          </div>
          <p className="portfolio-no-ratings"><span /> No proficiency percentages — just a toolkit that keeps growing.</p>
        </section>

        <section className="portfolio-section portfolio-container" id="projects">
          <SectionHeading index="03" title="Featured projects" subtitle="Projects built while learning, experimenting, and putting ideas into practice." />
          <div className="portfolio-project-toolbar">
            <div className="portfolio-project-filters" aria-label="Filter projects">
              {projectFilters.map((option) => (
                <Button
                  className="portfolio-filter-button"
                  key={option}
                  variant={filter === option ? "default" : "outline"}
                  size="sm"
                  onClick={() => { setFilter(option); setSelectedProject(null); }}
                  aria-pressed={filter === option}
                >
                  {option}
                </Button>
              ))}
            </div>
            <span className="portfolio-project-count">{filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}</span>
          </div>
          {filteredProjects.length > 0 ? (
            <div className="portfolio-project-grid">
              {filteredProjects.map((project, index) => (
                <article className="portfolio-project-card portfolio-panel" key={project.id}>
                  <ProjectArtwork project={project} />
                  <div className="portfolio-project-body">
                    <div className="portfolio-project-meta"><span>{project.category === "Other" ? "PROJECT" : project.category.toUpperCase()}</span><span>0{index + 1}</span></div>
                    <h3 className="font-portfolio-display">{project.title}</h3>
                    <p className="portfolio-project-description">{project.description}</p>
                    <div className="portfolio-project-tags">
                      {project.technologies.length > 0
                        ? project.technologies.map((technology) => <span key={technology}>{technology}</span>)
                        : <span>Technology details not provided</span>}
                    </div>
                    <div className="portfolio-project-actions">
                      <Button variant="outline" size="sm" disabled title="A repository URL has not been provided."><Github aria-hidden="true" /> Repo link not added</Button>
                      <Button variant="outline" size="sm" disabled title="A live demo URL has not been provided."><ExternalLink aria-hidden="true" /> Demo not added</Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="portfolio-details-button"
                        onClick={() => setSelectedProject((current) => current?.id === project.id ? null : project)}
                        aria-expanded={selectedProject?.id === project.id}
                      >
                        {selectedProject?.id === project.id ? "Close details" : "View details"} <ArrowUpRight aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="portfolio-empty-state">No projects are listed in this category yet.</p>
          )}
          {selectedProject && (
            <div className="portfolio-project-detail portfolio-panel" role="region" aria-label={`${selectedProject.title} details`}>
              <div><p className="portfolio-eyebrow">PROJECT NOTES</p><h3 className="font-portfolio-display">{selectedProject.title}</h3></div>
              <div>
                <p>{selectedProject.description}</p>
                <p>{selectedProject.technologies.length > 0 ? `Technologies: ${selectedProject.technologies.join(", ")}.` : "Technology details have not been supplied yet."}</p>
                <p>Repository and live demo links have not been provided.</p>
              </div>
            </div>
          )}
        </section>

        <section className="portfolio-section portfolio-container" id="achievements">
          <SectionHeading index="04" title="Achievements & milestones" subtitle="A few moments that reflect commitment, teamwork, and growth." />
          <div className="portfolio-achievements">
            {portfolioData.achievements.map((achievement) => (
              <article className="portfolio-achievement portfolio-panel" key={achievement.title}>
                <div className="portfolio-achievement-icon"><Trophy aria-hidden="true" /></div>
                <div className="portfolio-achievement-copy"><span>{achievement.type} · MILESTONE</span><h3 className="font-portfolio-display">{achievement.title}</h3><p>{achievement.description}</p></div>
                <ArrowUpRight className="portfolio-achievement-arrow" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-resume-band" id="resume">
          <div className="portfolio-container portfolio-resume-layout">
            <div className="portfolio-resume-mark"><FileText aria-hidden="true" /><span>CV / PDF</span></div>
            <div className="portfolio-resume-copy"><p className="portfolio-eyebrow">A CLOSER LOOK</p><h2 className="font-portfolio-display">Explore my resume</h2><p>Discover my education, technical skills, projects, and achievements in detail.</p>{resumeNotice && !portfolioData.links.resumePath && <p className="portfolio-inline-note" role="status">A resume PDF has not been provided, so a download is not available yet.</p>}</div>
            {portfolioData.links.resumePath ? (
              <Button asChild className="portfolio-primary-button"><a href={portfolioData.links.resumePath} download><Download aria-hidden="true" /> Download resume</a></Button>
            ) : (
              <Button className="portfolio-primary-button" onClick={downloadResume}><Download aria-hidden="true" /> Download resume</Button>
            )}
          </div>
        </section>

        <section className="portfolio-section portfolio-container" id="contact">
          <SectionHeading index="05" title="Let’s connect" subtitle="Learning, collaborating, and building meaningful things starts with a conversation." />
          <div className="portfolio-contact-grid">
            <div className="portfolio-contact-copy">
              <p>{portfolioData.contactCopy}</p>
              <div className="portfolio-contact-details">
                <div className="portfolio-contact-line"><Mail aria-hidden="true" /><div><span>EMAIL</span>{portfolioData.links.email ? <a href={`mailto:${portfolioData.links.email}`}>{portfolioData.links.email}</a> : <p>Email address not added</p>}</div></div>
                <div className="portfolio-contact-line"><Github aria-hidden="true" /><div><span>GITHUB</span>{portfolioData.links.github ? <a href={portfolioData.links.github} target="_blank" rel="noreferrer">Visit profile <ExternalLink aria-hidden="true" /></a> : <p>Profile link not added</p>}</div></div>
                <div className="portfolio-contact-line"><Linkedin aria-hidden="true" /><div><span>LINKEDIN</span>{portfolioData.links.linkedin ? <a href={portfolioData.links.linkedin} target="_blank" rel="noreferrer">Visit profile <ExternalLink aria-hidden="true" /></a> : <p>Profile link not added</p>}</div></div>
              </div>
            </div>
            <form className="portfolio-contact-form portfolio-panel" onSubmit={submitContactForm}>
              <div className="portfolio-form-heading"><div><span>CONTACT FORM</span><h3 className="font-portfolio-display">Send a note</h3></div><Send aria-hidden="true" /></div>
              <p className="portfolio-form-disclaimer">Message delivery is not configured. This form will not send or store your message.</p>
              <div className="portfolio-form-row">
                <div className="portfolio-form-field"><Label htmlFor="contact-name">Name</Label><Input id="contact-name" name="name" autoComplete="name" placeholder="Your name" required /></div>
                <div className="portfolio-form-field"><Label htmlFor="contact-email">Email</Label><Input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></div>
              </div>
              <div className="portfolio-form-field"><Label htmlFor="contact-subject">Subject</Label><Input id="contact-subject" name="subject" placeholder="What would you like to discuss?" required /></div>
              <div className="portfolio-form-field"><Label htmlFor="contact-message">Message</Label><Textarea id="contact-message" name="message" placeholder="Write your message..." rows={4} required /></div>
              {contactStatus && <p className="portfolio-inline-note" role="status">{contactStatus}</p>}
              <Button type="submit" className="portfolio-primary-button portfolio-form-submit">Check form <ArrowRight aria-hidden="true" /></Button>
            </form>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <div className="portfolio-container portfolio-footer-top">
          <a className="portfolio-brand" href="#home"><span className="portfolio-brand-mark">VJ</span><span className="portfolio-brand-name">Vadde Jhanshi</span></a>
          <p>Designed and developed by Vadde Jhanshi</p>
          <nav aria-label="Footer navigation">{navigation.map((item) => <a href={`#${item.id}`} key={item.id}>{item.label}</a>)}</nav>
        </div>
        <div className="portfolio-container portfolio-footer-bottom">
          <span>© {new Date().getFullYear()} Vadde Jhanshi</span>
          <span>BUILT WITH CURIOSITY <span className="portfolio-footer-dot">·</span> ALWAYS LEARNING</span>
          <Button asChild variant="ghost" size="sm" className="portfolio-back-top"><a href="#home">Back to top <ArrowUpRight aria-hidden="true" /></a></Button>
        </div>
      </footer>
    </div>
  );
}

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Vadde Jhanshi | Java Developer & Software Developer" },
      { name: "description", content: "Explore the portfolio of Vadde Jhanshi, a B.Tech CSE student specializing in AI and ML, passionate about Java development, software engineering, and building practical projects." },
      { property: "og:title", content: "Vadde Jhanshi | Java Developer & Software Developer" },
      { property: "og:description", content: "Explore the portfolio of Vadde Jhanshi, a B.Tech CSE student specializing in AI and ML, passionate about Java development, software engineering, and building practical projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" },
      { rel: "icon", href: "/favicon-vj.svg", type: "image/svg+xml" },
    ],
  }),
  component: App,
});