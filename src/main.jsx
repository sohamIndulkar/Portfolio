import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { achievements, education, experience, profile, projects, skills } from './profile.js';

const skillGroups = ['All', ...new Set(skills.map((skill) => skill.group))];

function App() {
  const [activeSkillGroup, setActiveSkillGroup] = useState('All');
  const [activeProject, setActiveProject] = useState(projects[0]);

  const filteredSkills = useMemo(() => {
    if (activeSkillGroup === 'All') return skills;
    return skills.filter((skill) => skill.group === activeSkillGroup);
  }, [activeSkillGroup]);

  return (
    <main>
      <Header />
      <Hero activeProject={activeProject} />
      <AchievementStrip />
      <ProjectLab activeProject={activeProject} setActiveProject={setActiveProject} />
      <Skills
        activeSkillGroup={activeSkillGroup}
        filteredSkills={filteredSkills}
        setActiveSkillGroup={setActiveSkillGroup}
      />
      <Timeline />
      <Contact />
    </main>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Go to top">
        <span>{profile.initials}</span>
        {profile.name}
      </a>
      <nav aria-label="Main navigation">
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function Hero({ activeProject }) {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">{profile.role}</p>
        <h1>{profile.headline}</h1>
        <p className="intro">{profile.summary}</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">
            View projects
          </a>
          <a className="button ghost" href={profile.resumeUrl} target="_blank" rel="noreferrer">
            Download resume
          </a>
        </div>
      </div>

      <div className="hero-panel" aria-label="Current live project preview">
        <div className="window-bar">
          <span></span>
          <span></span>
          <span></span>
          <p>{activeProject.shortName}.live</p>
        </div>
        <div className="preview-grid">
          <div>
            <p className="panel-label">Featured Build</p>
            <h2>{activeProject.title}</h2>
            <p>{activeProject.description}</p>
          </div>
          <LiveMetric label="Impact" value={activeProject.impact} />
          <LiveMetric label="Stack" value={activeProject.stack.slice(0, 3).join(' + ')} />
        </div>
      </div>
    </section>
  );
}

function LiveMetric({ label, value }) {
  return (
    <div className="live-metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function AchievementStrip() {
  return (
    <section className="achievement-strip" aria-label="Certifications">
      {achievements.map((item) => (
        <article key={item.value}>
          <span>{item.label}</span>
          <strong>{item.value}</strong>
          <p>{item.duration} | {item.category}</p>
          {item.certificateUrl ? (
            <a href={item.certificateUrl} target="_blank" rel="noreferrer">
              View certificate
            </a>
          ) : null}
        </article>
      ))}
    </section>
  );
}

function ProjectLab({ activeProject, setActiveProject }) {
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">Live Work</p>
        <h2>Projects that prove the skill.</h2>
      </div>

      <div className="project-lab">
        <div className="project-list" role="tablist" aria-label="Project selector">
          {projects.map((project) => (
            <button
              className={project.id === activeProject.id ? 'project-tab active' : 'project-tab'}
              key={project.id}
              onClick={() => setActiveProject(project)}
              role="tab"
              aria-selected={project.id === activeProject.id}
            >
              <span>{project.shortName}</span>
              <strong>{project.title}</strong>
            </button>
          ))}
        </div>

        <article className="project-detail">
          <div className="mock-app">
            <div className="mock-sidebar">
              {activeProject.mockNav.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="mock-content">
              <div className="mock-chart">
                {activeProject.bars.map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }}></i>
                ))}
              </div>
              <div className="mock-rows">
                {activeProject.features.map((feature) => (
                  <span key={feature}>{feature}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="project-meta">
            <h3>{activeProject.title}</h3>
            <p>{activeProject.longDescription}</p>
            <div className="tag-row">
              {activeProject.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="project-links">
              <a href={activeProject.liveUrl}>Live demo</a>
              <a href={activeProject.codeUrl}>Source code</a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function Skills({ activeSkillGroup, filteredSkills, setActiveSkillGroup }) {
  return (
    <section className="section" id="skills">
      <div className="section-heading inline">
        <div>
          <p className="eyebrow">Capability Map</p>
          <h2>Skills with signal, not filler.</h2>
        </div>
        <div className="segmented" aria-label="Skill category filter">
          {skillGroups.map((group) => (
            <button
              key={group}
              className={group === activeSkillGroup ? 'active' : ''}
              onClick={() => setActiveSkillGroup(group)}
            >
              {group}
            </button>
          ))}
        </div>
      </div>

      <div className="skills-grid">
        {filteredSkills.map((skill) => (
          <article className="skill-card" key={skill.name}>
            <div>
              <strong>{skill.name}</strong>
              <span>{skill.group}</span>
            </div>
            <div className="skill-meter" aria-label={`${skill.name} proficiency ${skill.level}%`}>
              <i style={{ width: `${skill.level}%` }}></i>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section className="section timeline-section" id="education">
      <div className="section-heading">
        <p className="eyebrow">Proof Trail</p>
        <h2>Education and growth timeline.</h2>
      </div>
      <div className="timeline-grid">
        <div>
          <h3>Education</h3>
          {education.map((item) => (
            <TimelineItem key={item.title} item={item} />
          ))}
        </div>
        <div>
          <h3>Experience</h3>
          {experience.map((item) => (
            <TimelineItem key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item }) {
  return (
    <article className="timeline-item">
      <span>{item.period}</span>
      <strong>{item.title}</strong>
      <p>{item.detail}</p>
      {item.internshipUrl ? (
        <a href={item.internshipUrl} target="_blank" rel="noreferrer">
          View proof
        </a>
      ) : null}
    </article>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div>
        <p className="eyebrow">Open To</p>
        <h2>{profile.contactHeadline}</h2>
        <p>{profile.contactText}</p>
      </div>
      <div className="contact-actions">
        <a className="button primary" href={`mailto:${profile.email}`}>
          Email me
        </a>
        <a className="button ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="button ghost" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </section>
  );
}

createRoot(document.getElementById('root')).render(<App />);
