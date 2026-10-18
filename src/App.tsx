import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Bookmark,
  Check, Github, GraduationCap,
  Linkedin, Mail, MapPin, Menu, Phone, Search, Sparkles, X
} from 'lucide-react';
import { education, experiences, profile, projects, skillGroups, uiStudies, type Project, type ProjectCategory } from './data/portfolio';
import { RacingCarHero } from './components/RacingCarHero';
import { Reveal } from './components/Reveal';
import { ProjectCard } from './components/ProjectCard';
import { ProjectDialog } from './components/ProjectDialog';
import { UIPlayground } from './components/UIPlayground';

const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'] as const;
type Filter = 'All' | ProjectCategory | 'Saved';
const filters: Filter[] = ['All', 'Full Stack', 'Frontend', 'Backend', 'Game', 'Saved'];

const routePath = (id: string) => id === 'home' ? '/' : `/${id}`;
const resolveRoute = () => {
  const name = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  return sections.includes(name as typeof sections[number]) ? name : 'home';
};

function usePageNavigation() {
  const [active, setActive] = useState(resolveRoute);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const trackScroll = () => {
      frame = 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      setProgress(Math.max(0, Math.min(100, window.scrollY / maxScroll * 100)));
      setScrolled(window.scrollY > 36);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(trackScroll); };
    const navigate = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href]');
      if (!link || link.target || link.hasAttribute('download')) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.hash || url.search) return;
      const pathName = url.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
      if (pathName && !sections.includes(pathName as typeof sections[number])) return;
      event.preventDefault();
      if (location.pathname !== url.pathname) history.pushState({}, '', url.pathname);
      setActive(pathName || 'home');
      window.scrollTo({ top: 0, behavior: 'auto' });
      requestAnimationFrame(trackScroll);
    };
    const restore = () => {
      setActive(resolveRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
      requestAnimationFrame(trackScroll);
    };
    document.addEventListener('click', navigate);
    window.addEventListener('popstate', restore);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    trackScroll();
    return () => {
      document.removeEventListener('click', navigate);
      window.removeEventListener('popstate', restore);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return { active, progress, scrolled };
}

function External({ href, children, className = '', label }: { href: string; children: ReactNode; className?: string; label?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>{children}</a>;
}

function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return <div className="section-label"><span className="section-number">{index}</span><span className="section-label-line" /><span>{children}</span></div>;
}

function WorkFocus() {
  return (
    <div className="about-focus" aria-label="Areas of work">
      <span className="about-focus-kicker">DESIGN • DEVELOP • REFINE</span>
      <h3>From interface to implementation.</h3>
      <div className="about-focus-rows">
        <div><span className="about-focus-number">01</span><div><strong>Interactive interfaces</strong><p>React, TypeScript and UI/UX prototyping.</p></div></div>
        <div><span className="about-focus-number">02</span><div><strong>Backend systems</strong><p>FastAPI, Python and PostgreSQL applications.</p></div></div>
        <div><span className="about-focus-number">03</span><div><strong>Creative projects</strong><p>Canvas experiments and Python games.</p></div></div>
      </div>
    </div>
  );
}

function Header({ active, scrolled }: { active: string; scrolled: boolean }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);
  const navigate = () => setOpen(false);
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="/" className="wordmark home-wheel-link" onClick={navigate} aria-label="Lin Khant home"><span className="wheel-mark" aria-hidden="true"><img src="/images/f1-wheel.png" alt="" /></span><span>LK<span className="wordmark-dot">.</span></span></a>
        <nav className={`primary-nav ${open ? 'nav-open' : ''}`} id="site-navigation" aria-label="Main navigation">
          {sections.map(id => (
            <a key={id} href={routePath(id)} aria-current={active === id ? 'location' : undefined} onClick={navigate} className={active === id ? 'is-active' : ''}>
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="mobile-nav-email" onClick={navigate}>Email me <ArrowUpRight size={15} /></a>
        </nav>
        <div className="header-right">
          <a className="header-availability" href="/contact"><span className="availability-dot" /> <span className="internship-status">AVAILABLE</span> · INTERNSHIP 2027 <ArrowUpRight size={15} /></a>
          <button className="menu-toggle icon-button" onClick={() => setOpen(v => !v)} aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="site-navigation">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <RacingCarHero />
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-eyebrow"><span className="eyebrow-dash" /> PORTFOLIO <span className="eyebrow-mid">/</span> 2026—27 <span className="eyebrow-mid">/</span> OPEN TO WORK</p>
          <h1 className="hero-title" id="hero-title"><span className="name-line"><span>LIN</span></span><span className="name-line"><span>KHANT<span className="name-period">.</span></span></span></h1>
          <div className="hero-summary">
            <p className="hero-role">{profile.role}</p>
            <p className="hero-tagline">{profile.tagline}</p>
          </div>
          <div className="hero-details">
            <span><MapPin size={17} strokeWidth={1.8} /> {profile.location}</span>
            <span><span className="availability-dot" /> {profile.availability}</span>
          </div>
          <div className="hero-ctas">
            <a href="/projects" className="btn btn-primary">View Projects <ArrowUpRight size={18} className="arrow-animate" /></a>
            <a href="/contact" className="btn btn-outline">Contact Me <ArrowRight size={18} className="arrow-animate" /></a>
            <External href={profile.github} className="btn btn-text" label="Lin Khant on GitHub, opens new tab"><Github size={19} /> GitHub <ArrowUpRight size={15} /></External>
          </div>
          <p className="hero-helper-copy">Explore the Formula-inspired car behind this introduction. Hover to separate its bodywork; click a part to inspect it.</p>
        </div>
        <div className="hero-note" aria-hidden="true"><span className="hero-note-seal">01</span><span>FORMULA CONCEPT<br />INTERACTIVE TEARDOWN</span></div>
        <a href="/about" className="scroll-cue">EXPLORE MY WORK <ArrowDownRight size={17} /></a>
      </div>
    </section>
  );
}

const overview = [
  { id: 'about', number: '01', name: 'About & education', desc: 'Who I am, what I enjoy building, and my studies.' },
  { id: 'skills', number: '02', name: 'Skills', desc: 'Explore the interactive orbit of my technical toolkit.' },
  { id: 'experience', number: '03', name: 'Experience', desc: 'Internships, technical support, and independent work.' },
  { id: 'projects', number: '04', name: 'Projects', desc: 'Live applications, GitHub repositories, and UI interactions.' },
  { id: 'contact', number: '05', name: 'Contact', desc: 'Internship availability and ways to get in touch.' },
];

function PageOverview() {
  return (
    <section className="page-overview" aria-labelledby="overview-heading">
      <div className="container">
        <div className="page-overview-top">
          <span className="eyebrow">EXPLORE MY PORTFOLIO</span>
          <h2 id="overview-heading">Choose where to <em>begin.</em></h2>
          <p>Everything is on its own page — jump directly to the section you need.</p>
        </div>
        <div className="page-overview-grid">
          {overview.map(item => (
            <a key={item.id} href={routePath(item.id)} className="overview-link">
              <span className="overview-index">{item.number} / EXPLORE</span>
              <strong>{item.name}</strong>
              <span className="overview-desc">{item.desc}</span>
              <ArrowUpRight size={21} className="overview-arrow" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section section-about" id="about" aria-labelledby="about-title">
      <div className="container">
        <Reveal><SectionLabel index="01">A LITTLE INTRODUCTION</SectionLabel></Reveal>
        <div className="about-layout">
          <Reveal className="about-intro">
            <h1 id="about-title" className="display-heading">Curiosity meets <em>craft.</em></h1>
            <p className="about-copy">{profile.about}</p>
            <div className="interests-block"><h3>Open to internship roles in</h3><p>{profile.interests.join('  ·  ')}</p></div>
            <a className="text-link" href="/projects">A look at what I build <ArrowUpRight size={18} /></a>
          </Reveal>
          <Reveal delay={100} className="about-side">
            <WorkFocus />
          </Reveal>
        </div>
        <Reveal>
          <div className="education-block">
            <div><h3 className="subsection-heading"><GraduationCap size={22} /> Education</h3><p className="muted-small">The foundation behind the work.</p></div>
            <div className="education-list">
              {education.map(item => (
                <article className="education-row" key={item.degree}>
                  <div><h4>{item.degree}</h4><p>{item.school}</p>{item.detail && <p className="education-detail">{item.detail}</p>}</div>
                  <time>{item.date}</time>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-skills skills-route-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionLabel index="02">TOOLS OF THE TRADE</SectionLabel>
        <div className="section-heading-row">
          <h1 className="display-heading" id="skills-title">My technical <em>universe.</em></h1>
          <p className="section-side-copy">An interactive orbit of technologies I've worked with. Select any skill to see how I've used it.</p>
        </div>
        <div className="skills-orbit-container">
          <iframe
            src="/skills-orbit.html"
            className="skills-orbit-frame"
            title="Interactive rotating skills orbit: click a skill to view my experience"
            loading="eager"
          />
        </div>
        <details className="skills-accessible-list">
          <summary>Browse all skills by category</summary>
          <div className="skills-accessible-grid">
            {skillGroups.map(group => (
              <div key={group.name}><h2>{group.name}</h2><p>{group.values.join(' · ')}</p></div>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section section-experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <Reveal><SectionLabel index="03">WHERE I'VE BEEN</SectionLabel></Reveal>
        <div className="section-heading-row"><Reveal><h1 className="display-heading" id="experience-title">Learning by <em>doing.</em></h1></Reveal><Reveal><p className="section-side-copy">Professional exposure and independent projects, each adding something to the next.</p></Reveal></div>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <Reveal key={exp.title}>
              <article className="experience-item">
                <div className="experience-time"><span className="timeline-node" /><span>{exp.period}</span></div>
                <div className="experience-body"><span className="experience-index">0{index + 1} / EXPERIENCE</span><h3>{exp.title}</h3><p className="experience-company">{exp.company}</p><ul>{exp.points.map(point => <li key={point}>{point}</li>)}</ul></div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects({ saved, onToggleSaved }: { saved: string[]; onToggleSaved: (id: string) => void }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const [current, setCurrent] = useState<Project | null>(null);
  const [activeStudy, setActiveStudy] = useState<(typeof uiStudies)[number] | null>(null);
  const visible = useMemo(() => projects.filter(p => {
    const matches = filter === 'All' || (filter === 'Saved' ? saved.includes(p.id) : p.category === filter || (filter === 'Backend' && p.technologies.includes('FastAPI')));
    const q = query.trim().toLowerCase();
    return matches && (!q || `${p.title} ${p.description} ${p.contribution} ${p.technologies.join(' ')}`.toLowerCase().includes(q));
  }), [filter, query, saved]);

  return (
    <section className="section section-projects" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal><SectionLabel index="04">SELECTED WORK</SectionLabel></Reveal>
        <div className="section-heading-row projects-header"><Reveal><h1 id="projects-title" className="display-heading">Things I've <em>built.</em></h1></Reveal><Reveal><p className="section-side-copy">A mix of application development, backend systems and creative experiments. Some projects include interactive previews that run directly inside this portfolio.</p></Reveal></div>
        <div className="project-toolbar">
          <div className="filter-list" role="group" aria-label="Filter projects by category">
            {filters.map(item => <button key={item} type="button" className={`filter-button ${filter === item ? 'is-current' : ''}`} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item === 'Saved' && <Bookmark size={14} fill={filter === 'Saved' ? 'currentColor' : 'none'} />}{item}</button>)}
          </div>
          <label className="project-search"><Search size={18} aria-hidden="true" /><span className="sr-only">Search projects</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search projects..." /></label>
        </div>
        <p className="results-count" aria-live="polite">SHOWING {visible.length} OF {projects.length} PROJECTS</p>
        {visible.length ? (
          <div className="project-grid">
            {visible.map((project, index) => <Reveal key={project.id} delay={(index % 2) * 80}><ProjectCard project={project} saved={saved.includes(project.id)} onToggleSaved={onToggleSaved} onOpen={setCurrent} /></Reveal>)}
          </div>
        ) : (
          <div className="empty-state"><Sparkles size={30} /><h3>No projects found</h3><p>Try another search term or category{filter === 'Saved' ? ', or bookmark a project first' : ''}.</p><button className="btn btn-outline" onClick={() => { setFilter('All'); setQuery(''); }}>Clear filters <ArrowRight size={16} /></button></div>
        )}
        <Reveal>
          <External href={profile.moreProjects} className="more-projects" label="Explore more projects and source code on GitHub (new tab)"><span><Github size={23} /><span>Explore more projects and source code on <strong>GitHub</strong></span></span><ArrowUpRight size={29} /></External>
        </Reveal>
        <Reveal>
          <div className="studies-heading"><div><span className="eyebrow">INTERACTION LIBRARY</span><h3>Interactive UI <em>studies.</em></h3></div><p>Explore seven working frontend interactions, with their original styling intact. These are credited third-party reference effects, separate from my own projects.</p></div>
          <div className="studies-grid">
            {uiStudies.map(study => <article className="study-card" key={study.id}>
              <img src={study.preview} alt={`Illustrated concept, not an actual screenshot: ${study.title}`} loading="lazy" decoding="async" />
              <div className="study-card-body"><span className="study-type">INTERACTIVE REFERENCE · THIRD-PARTY</span><h4>{study.title}</h4><p>{study.summary}</p><div className="study-tags">{study.technologies.map(t => <span key={t}>{t}</span>)}</div><button className="study-run-button" type="button" onClick={() => setActiveStudy(study)}>Open original interaction <ArrowUpRight size={16}/></button><span className="study-credit">Original third-party effect · Styling preserved</span></div>
            </article>)}
          </div>
        </Reveal>
      </div>
      <ProjectDialog project={current} onClose={() => setCurrent(null)} saved={Boolean(current && saved.includes(current.id))} onToggleSaved={onToggleSaved} />
      <UIPlayground study={activeStudy} onClose={() => setActiveStudy(null)} />
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState<'idle' | 'success' | 'error'>('idle');
  useEffect(() => {
    if (copied === 'idle') return;
    const timeout = window.setTimeout(() => setCopied('idle'), 2700);
    return () => window.clearTimeout(timeout);
  }, [copied]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied('success');
    } catch {
      setCopied('error');
    }
  }
  return (
    <section className="section section-contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal><SectionLabel index="05">GET IN TOUCH</SectionLabel></Reveal>
        <Reveal>
          <div className="contact-panel">
            <div className="contact-orbit" aria-hidden="true" />
            <div className="contact-content"><p className="contact-eyebrow"><span className="availability-dot" /> {profile.availability}</p><h1 id="contact-title">Let's build<br /><em>something good.</em></h1><p>Have an internship opportunity, a project idea, or just want to say hello? I'd be glad to connect.</p>
              <div className="contact-actions"><a className="btn btn-cream" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={19} className="arrow-animate" /></a><button className="btn btn-ghost" onClick={copyEmail} aria-live="polite">{copied === 'success' ? <Check size={18} /> : <Mail size={18} />}{copied === 'success' ? 'Email copied!' : copied === 'error' ? 'Copy unavailable' : 'Copy email'}</button></div>
            </div>
            <div className="contact-details"><a href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email} <ArrowUpRight size={15} /></a><a href={`tel:${profile.phoneHref}`}><Phone size={18} /> {profile.phone} <ArrowUpRight size={15} /></a><External href={profile.github}><Github size={18} /> GitHub <ArrowUpRight size={15} /></External><External href={profile.linkedin}><Linkedin size={18} /> LinkedIn <ArrowUpRight size={15} /></External></div>
          </div>
        </Reveal>
        <div className="personal-row">
          <Reveal><div><h3>Languages</h3><div className="personal-items">{profile.languages.map(l => <span key={l.language}><strong>{l.language}</strong> <span>{l.level}</span></span>)}</div></div></Reveal>
          <Reveal><div><h3>Beyond the screen</h3><p>{profile.hobbies.join('  ·  ')}</p></div></Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-layout"><a href="/" className="footer-name" aria-label="Back to top">LIN KHANT<span>.</span></a><p>Made with intention. Built with code.</p><div className="footer-links"><External href={profile.github} label="GitHub, new tab"><Github size={19} /></External><External href={profile.linkedin} label="LinkedIn, new tab"><Linkedin size={19} /></External><a href={`mailto:${profile.email}`} aria-label="Email Lin"><Mail size={19} /></a></div><span className="footer-copyright">© {new Date().getFullYear()} Lin Khant</span></div>
    </footer>
  );
}

export default function App() {
  const { active, progress, scrolled } = usePageNavigation();
  useEffect(() => { document.title = `${active === 'home' ? 'Portfolio' : active[0].toUpperCase() + active.slice(1)} — Lin Khant`; }, [active]);
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem('lin-khant-saved-projects') || '[]');
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
    } catch { return []; }
  });
  const toggleSaved = (id: string) => setSaved(prev => prev.includes(id) ? prev.filter(k => k !== id) : [...prev, id]);
  useEffect(() => {
    try { localStorage.setItem('lin-khant-saved-projects', JSON.stringify(saved)); } catch { /* Storage is optional */ }
  }, [saved]);
  useEffect(() => {
    let frame = 0;
    const rotateWheel = () => {
      frame = 0;
      const rotation = `${window.scrollY * 1.2}deg`;
      document.documentElement.style.setProperty('--scroll-wheel-angle', rotation);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(rotateWheel); };
    rotateWheel();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); if (frame) cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    const onHomeClick = (event: MouseEvent) => {
      const target=event.target;
      if (!(target instanceof Element)) return;
      const link=target.closest('a[href="/"],a[href="#main-content"]');
      if (!link) return;
      document.documentElement.classList.remove('racing-home');
      void document.documentElement.offsetWidth;
      document.documentElement.classList.add('racing-home');
      window.setTimeout(() => document.documentElement.classList.remove('racing-home'), 1100);
    };
    document.addEventListener('click',onHomeClick);
    return () => document.removeEventListener('click',onHomeClick);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      <Header active={active} scrolled={scrolled} />
      <main id="main-content" key={active} className={`page-shell route-${active}`}>
        {active === 'home' && <><Hero /><PageOverview /></>}
        {active === 'about' && <About />}
        {active === 'skills' && <Skills />}
        {active === 'experience' && <Experience />}
        {active === 'projects' && <Projects saved={saved} onToggleSaved={toggleSaved} />}
        {active === 'contact' && <Contact />}
      </main>
      <Footer />
      <a className={`back-to-top ${scrolled ? 'is-visible' : ''}`} href="#main-content" aria-label="Back to top"><span className="wheel-mark" aria-hidden="true"><img src="/images/f1-wheel.png" alt="" /></span></a>
    </>
  );
}
