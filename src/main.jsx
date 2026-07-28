import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowUpRight, Award, Check, ChevronRight, Github,
  Linkedin, Mail, MapPin, Menu, ShieldCheck, Sparkles, X
} from "lucide-react";
import { profile } from "./profile";
import "./styles.css";

const SectionTitle = ({ eyebrow, title, aside }) => (
  <div className="section-heading">
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
    {aside && <p className="section-aside">{aside}</p>}
  </div>
);

const ExternalLink = ({ href, children, className = "" }) => (
  <a className={className} href={href} target="_blank" rel="noreferrer">
    {children}<ArrowUpRight size={15} strokeWidth={1.8} />
  </a>
);

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
    return () => reveal.disconnect();
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const navigate = () => setMenuOpen(false);

  return (
    <>
      <header className="nav-wrap">
        <nav>
          <a className="brand" href="#top" aria-label="Home"><span>{profile.initials}</span>{profile.name}</a>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#about" onClick={navigate}>About</a>
            <a href="#work" onClick={navigate}>Work</a>
            <a href="#experience" onClick={navigate}>Experience</a>
            <a href="#credentials" onClick={navigate}>Credentials</a>
            <a className="nav-cta" href={`mailto:${profile.email}`} onClick={navigate}>Let’s talk <ArrowUpRight size={14} /></a>
          </div>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grain" />
          <div className="hero-copy reveal">
            <p className="status"><span /> {profile.availability}</p>
            <h1>Building systems<br />that <em>endure.</em></h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">Explore my work <ChevronRight size={17} /></a>
              <ExternalLink className="button text-button" href={profile.links.linkedin}>LinkedIn</ExternalLink>
            </div>
          </div>
          <aside className="hero-card reveal">
            <div className="monogram">{profile.initials}</div>
            <div>
              <p className="card-label">Currently</p>
              <h3>{profile.role}</h3>
            </div>
            <div className="location"><MapPin size={15} /> {profile.location}</div>
            <div className="social-row">
              <ExternalLink href={profile.links.github}><Github size={17} /> GitHub</ExternalLink>
              <ExternalLink href={profile.links.linkedin}><Linkedin size={17} /> LinkedIn</ExternalLink>
            </div>
          </aside>
          <a className="scroll-cue" href="#about"><ArrowDown size={17} /> Scroll to discover</a>
        </section>

        <section className="about section-pad" id="about">
          <SectionTitle eyebrow="01 / About" title="A builder at heart." />
          <div className="about-grid reveal">
            <p className="about-lead">{profile.summary}</p>
            <div className="about-right">
              <p>I combine technical depth with a practical, people-first approach. The goal is never just to ship—it is to create solutions that remain useful, maintainable, and clear long after launch.</p>
              <div className="stats">
                {profile.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
              </div>
            </div>
          </div>
          <div className="skill-ticker" aria-label="Skills">
            <div>{[...profile.skills, ...profile.skills].map((skill, i) => <span key={`${skill}-${i}`}>{skill}<i>✦</i></span>)}</div>
          </div>
        </section>

        <section className="projects section-pad" id="work">
          <SectionTitle eyebrow="02 / Selected work" title="Made with intent." aside="A selection of practical projects that solve real infrastructure and delivery challenges." />
          <div className="project-list">
            {profile.projects.map((project) => (
              <a className="project reveal" href={project.href} target="_blank" rel="noreferrer" key={project.title}>
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <span className="project-arrow"><ArrowUpRight /></span>
              </a>
            ))}
          </div>
          <ExternalLink className="all-projects" href={profile.links.github}><Github size={18} /> View all repositories</ExternalLink>
        </section>

        <section className="experience section-pad" id="experience">
          <SectionTitle eyebrow="03 / Experience" title="The road so far." />
          <div className="timeline">
              {profile.experience.map((item, i) => (
              <article className="timeline-item reveal" key={`${item.company}-${item.period}`}>
                <div className="timeline-marker"><span>{String(i + 1).padStart(2, "0")}</span></div>
                <p className="period">{item.period}</p>
                <div className="timeline-content">
                  <h3>{item.role}</h3>
                  <h4>{item.company}</h4>
                  <p>{item.description}</p>
                  <div className="highlights">{item.highlights.map((h) => <span key={h}><Check size={13} />{h}</span>)}</div>
                </div>
              </article>
              ))}
          </div>
          <div className="education-card reveal">
            <p className="eyebrow">Education</p>
            <div>
              <h3>{profile.education.degree}</h3>
              <p>{profile.education.field}</p>
            </div>
            <div>
              <strong>{profile.education.institution}</strong>
              <span>{profile.education.year}</span>
            </div>
          </div>
        </section>

        <section className="credentials section-pad" id="credentials">
          <SectionTitle eyebrow="04 / Credentials" title="Always learning." aside="Verified certifications and active areas of study—because staying curious is part of the job." />
          <div className="credential-layout">
            <div className="cert-grid">
              {profile.certifications.map((cert) => (
                <article className="cert-card reveal" key={cert.title}>
                  <div className="cert-top"><div className="cert-icon">{cert.code}</div><ShieldCheck size={20} /></div>
                  <div><p>{cert.issuer}</p><h3>{cert.title}</h3></div>
                  <span>{cert.year}</span>
                </article>
              ))}
              <ExternalLink className="credly-card reveal" href={profile.links.credly}>
                <div><Award /><span>Verified on</span><strong>Credly</strong></div><ArrowUpRight />
              </ExternalLink>
            </div>
            <div className="learning reveal">
              <div className="learning-title"><Sparkles size={20} /><div><p>Now exploring</p><h3>Learning in public</h3></div></div>
              {profile.learning.map((item) => (
                <div className="learning-item" key={item.topic}>
                  <div><strong>{item.topic}</strong><span className="learning-status">{item.status}</span></div>
                  <p>{item.source}</p>
                </div>
              ))}
              <div className="achievement-list">
                <p>Career highlights</p>
                {profile.achievements.map((item) => (
                  <span key={item}><Check size={13} />{item}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact section-pad">
          <p className="eyebrow">05 / Get in touch</p>
          <div className="contact-row reveal">
            <h2>Let’s build something<br /><em>worth keeping.</em></h2>
            <div>
              <p>I’m always glad to discuss cloud, platforms, automation, or a role where thoughtful engineering matters.</p>
              <button className="email-button" onClick={copyEmail}>
                {copied ? <><Check size={18} /> Email copied</> : <><Mail size={18} /> {profile.email}</>}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="brand"><span>{profile.initials}</span>{profile.name}</div>
        <p>Designed with care. Built to evolve.</p>
        <div><ExternalLink href={profile.links.github}>GitHub</ExternalLink><ExternalLink href={profile.links.linkedin}>LinkedIn</ExternalLink><ExternalLink href={profile.links.credly}>Credly</ExternalLink></div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
