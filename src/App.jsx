
import React from "react";
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, ShieldCheck, Cloud, BrainCircuit, Terminal, Layers3,
  ExternalLink, MoveUpRight, Sparkles, Workflow, Cpu
} from 'lucide-react';

const GITHUB = 'https://github.com/rasibarshad-23';
const LINKEDIN = 'https://www.linkedin.com/in/rasib-arshad/';
const LINKEDIN_CERTIFICATIONS = 'https://www.linkedin.com/in/rasib-arshad/details/certifications/';

const projects = [
  {
    number: '01', type: 'SECURITY / SYSTEMS', title: 'Vault Management System',
    subtitle: 'Two-factor authentication · Offline data storage',
    description: 'A secure, offline vault built in x86 Assembly with MASM. Includes PIN and backup-code authentication, XOR-based data protection, attempt limiting and binary file storage.',
    tags: ['x86 Assembly', 'MASM', 'Irvine32', 'File I/O'], tone: 'lime', symbol: '⌘'
  },
  {
    number: '02', type: 'ALGORITHMS / SIMULATION', title: 'Autonomous Drone Simulator',
    subtitle: 'Pathfinding · Resource-aware mission planning',
    description: 'An interactive C++ simulation exploring autonomous navigation, target prioritization, obstacle avoidance and mission decisions using graph algorithms and classic data structures.',
    tags: ['C++', 'SFML', 'BFS / DFS / A*', 'OpenWeather API'], tone: 'blue', symbol: '⌁'
  },
  {
    number: '03', type: 'SOFTWARE ENGINEERING', title: 'SVRAS',
    subtitle: 'Software Vulnerability & Risk Analysis System',
    description: 'A requirements-engineering project for vulnerability analysis, with structured elicitation, MoSCoW prioritization, an IEEE-style SRS, UML models and requirements traceability.',
    tags: ['SRE', 'NVD API', 'CVSS', 'OWASP', 'UML'], tone: 'violet', symbol: '◈'
  },
  {
    number: '04', type: 'OBJECT-ORIENTED DESIGN', title: 'Space Mission Control',
    subtitle: 'A modular spacecraft mission simulation',
    description: 'A menu-driven C++ application modelling mission phases, spacecraft subsystems and crew management through abstraction, encapsulation, inheritance and polymorphism.',
    tags: ['C++', 'OOP', 'Composition', 'Polymorphism'], tone: 'orange', symbol: '✳'
  },
  {
    number: '05', type: 'SYSTEM DESIGN', title: 'Learning Management System',
    subtitle: 'Requirements, architecture & test design',
    description: 'A software engineering design project covering enrollment, course materials, submissions, grading, progress tracking, notifications, UML models and structured testing.',
    tags: ['SRS', 'UML', 'Architecture', 'Testing'], tone: 'blue', symbol: '▦'
  },
  {
    number: '06', type: 'FOUNDATIONS', title: 'Library Management System',
    subtitle: 'A file-based C++ application',
    description: 'A console application for managing books, issuing and returning items, and storing records using foundational programming concepts and file handling.',
    tags: ['C++', 'File Handling', 'Arrays', 'Functions'], tone: 'lime', symbol: '⌂'
  }
];

const certifications = [
  ['AWS Security and Cost Management Concepts', 'DataCamp · Sep 2026', 'https://www.datacamp.com/completed/statement-of-accomplishment/course/6a77d227938e4fb39b51fcd0ab39b1b954ea4df5'],
  ['AWS Cloud Technology and Services Concepts', 'DataCamp · Aug 2026', 'https://www.datacamp.com/completed/statement-of-accomplishment/course/cac8910370def606f9ccfae27bb2da5fa0edfc61'],
  ['AWS Concepts', 'DataCamp · Aug 2026', 'https://www.datacamp.com/completed/statement-of-accomplishment/course/3bb5db74e886da4205b9fb36bfff358b9ae1dd8a'],
  ['Generative AI Application Developer', 'HEC Pakistan · Mar 2026', LINKEDIN_CERTIFICATIONS],
  ['Social Welfare', 'Waduha Welfare Organization · Mar 2026', LINKEDIN_CERTIFICATIONS],
  ['Riphah Computing Challenge Cup 2k25', 'Riphah International University · Nov 2025', LINKEDIN_CERTIFICATIONS],
  ['Google Soft Skills Program', 'PAFLA · Dec 2024', LINKEDIN_CERTIFICATIONS]
];

const skillGroups = [
  { icon: Code2, name: 'Programming', items: 'C++ · Python · x86 Assembly' },
  { icon: BrainCircuit, name: 'AI & Algorithms', items: 'Pathfinding · Data Structures · Generative AI' },
  { icon: Cloud, name: 'Cloud', items: 'AWS fundamentals · Cloud security · Cost management' },
  { icon: ShieldCheck, name: 'Security', items: 'Vulnerability analysis · CVSS · OWASP concepts' },
  { icon: Layers3, name: 'Engineering', items: 'OOP · SRS · UML · Software testing' },
  { icon: Terminal, name: 'Tools', items: 'Git · GitHub · SFML · MASM · Figma · Jira' }
];

const reveal = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.22, 1, 0.36, 1] } } };

function SectionLabel({ index, children }) {
  return <div className="section-label"><span>{index}</span><span className="label-line"/><span>{children}</span></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#top" onClick={closeMenu}><span className="brand-mark">R<span>.</span></span><span>RASIB ARSHAD</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {[['About','#about'],['Work','#work'],['Expertise','#expertise'],['Journey','#journey']].map(([label,href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={14}/></a>
        </nav>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:.12}}><span className="live-dot"/> SOFTWARE ENGINEERING STUDENT <span className="eyebrow-divider">/</span> LAHORE, PK</motion.div>
            <motion.h1 initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.2}}>Ideas into<br/><span className="outline-word">systems.</span><br/><span className="accent-word">One build</span><br/>at a time<span className="period">.</span></motion.h1>
            <motion.p className="hero-intro" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.65}}>I’m <strong>Muhammad Rasib Arshad</strong> — a software engineering student exploring the space between thoughtful engineering, intelligent systems and secure technology.</motion.p>
            <motion.div className="hero-actions" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.8}}>
              <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17}/></a>
              <a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">Connect with me <ArrowUpRight size={15}/></a>
            </motion.div>
          </div>
          <motion.div className="hero-art" initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.3}}>
            <div className="art-topline"><span>FIG. 001 — THE BUILDER</span><span>LAHORE / PK</span></div>
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
            <div className="core-object"><div className="core-inner"><span>R</span><i/></div></div>
            <div className="orbit-node node-a"><span>01</span><b>CODE</b></div>
            <div className="orbit-node node-b"><span>02</span><b>THINK</b></div>
            <div className="orbit-node node-c"><span>03</span><b>BUILD</b></div>
            <div className="art-coordinate coord-a">SYSTEMS / 2026</div><div className="art-coordinate coord-b">CURIOSITY → OUTPUT</div>
            <div className="art-bottomline"><span>IN CONSTANT DEVELOPMENT</span><span className="art-cross">✳</span></div>
          </motion.div>
          <div className="hero-foot"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/><span>01 — 06</span></div>
        </section>

        <section className="intro-strip"><div className="wrap strip-inner"><span>CURIOUS BY DEFAULT</span><span className="strip-star">✳</span><span>BUILT THROUGH EXPERIMENTATION</span><span className="strip-star">✳</span><span>GROWING WITH EVERY PROJECT</span></div></section>

        <section className="section wrap about-section" id="about">
          <SectionLabel index="01">A LITTLE CONTEXT</SectionLabel>
          <div className="about-grid">
            <motion.h2 variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}}>Not just learning<br/>how things work.<br/><span className="muted-heading">Learning how to</span><br/><em>make them work.</em></motion.h2>
            <motion.div className="about-copy" variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}}>
              <p>I’m pursuing a BS in Software Engineering at the <strong>NASTP Institute of Information Technology</strong> (2024–2028). I enjoy taking concepts from coursework and turning them into working systems — from low-level programming and algorithms to requirements engineering and cloud fundamentals.</p>
              <p>I’m especially interested in how software can be made more useful, reliable and secure. I learn best by building, testing, breaking things and understanding why they work.</p>
              <div className="about-note"><Sparkles size={16}/><span>Currently expanding my foundations in cloud technologies, AI and cybersecurity.</span></div>
              <a className="inline-link" href={GITHUB} target="_blank" rel="noreferrer">A closer look at my code <ArrowUpRight size={15}/></a>
            </motion.div>
          </div>
          <div className="metrics-row">
            <div><strong>2024<span>—</span>28</strong><small>UNDERGRADUATE JOURNEY</small></div>
            <div><strong>06<span>+</span></strong><small>FEATURED BUILDS</small></div>
            <div><strong>07</strong><small>CERTIFICATES & MILESTONES</small></div>
            <div><strong>∞</strong><small>THINGS LEFT TO LEARN</small></div>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="wrap">
            <SectionLabel index="02">SELECTED WORK</SectionLabel>
            <div className="section-heading-row"><div><h2>Proof of <em>practice.</em></h2><p className="section-subtitle">A selection of academic builds, engineering exercises and experiments.</p></div><span className="side-index">PROJECT INDEX / 2024—26</span></div>
            <div className="project-grid">
              {projects.map((project) => (
                <motion.article className={`project-card ${project.tone}`} key={project.number} variants={reveal} initial="hidden" whileInView="show" viewport={{once:true,amount:.15}}>
                  <div className="project-card-top"><span>{project.number} / {project.type}</span><span className="project-symbol">{project.symbol}</span></div>
                  <div className="project-visual"><div className="visual-grid"/><div className="visual-orb"><span>{project.symbol}</span></div><span className="visual-caption">RASIB.AR / LAB NOTES</span></div>
                  <div className="project-body"><p className="project-subtitle">{project.subtitle}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="tag-list">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div>
                  <a className="project-link" href={GITHUB} target="_blank" rel="noreferrer"><span>Explore on GitHub</span><MoveUpRight size={16}/></a>
                </motion.article>
              ))}
            </div>
            <div className="all-work"><span>MORE EXPERIMENTS LIVE ON GITHUB</span><a href={GITHUB} target="_blank" rel="noreferrer">Browse repositories <ArrowUpRight size={16}/></a></div>
          </div>
        </section>

        <section className="section wrap expertise-section" id="expertise">
          <SectionLabel index="03">THE TOOLKIT</SectionLabel>
          <div className="section-heading-row"><div><h2>What I’m <em>working with.</em></h2><p className="section-subtitle">A growing toolkit, shaped by coursework and hands-on practice.</p></div><span className="side-index">LEARN / APPLY / REFINE</span></div>
          <div className="skills-grid">{skillGroups.map(({icon:Icon,name,items},i)=><motion.div className="skill-item" key={name} variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}}><span className="skill-index">0{i+1}</span><Icon size={21} strokeWidth={1.5}/><div><h3>{name}</h3><p>{items}</p></div></motion.div>)}</div>
        </section>

        <section className="section journey-section" id="journey">
          <div className="wrap journey-grid">
            <div><SectionLabel index="04">THE JOURNEY SO FAR</SectionLabel><h2>Small steps.<br/><em>Real momentum.</em></h2><p className="section-subtitle">Learning is the work. These are a few milestones along the way.</p><div className="leadership-card"><div className="leadership-icon"><Workflow size={20}/></div><div><span>BEYOND THE IDE</span><h3>Head, Al-Muhsineen Islamic Society</h3><p>NASTP Institute of Information Technology</p><p className="leadership-detail">A student leadership role focused on community, coordination and creating meaningful campus experiences.</p></div></div></div>
            <div className="credentials">
              <div className="credentials-header"><span>CERTIFICATIONS & MILESTONES</span><span>07 ITEMS</span></div>
              {certifications.map(([name, meta, url], i) => (
                <a className="credential" key={name} href={url} target="_blank" rel="noreferrer">
                  <span className="credential-no">0{i + 1}</span>
                  <div><h3>{name}</h3><p>{meta}</p></div>
                  <ArrowUpRight size={15}/>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact"><div className="wrap contact-wrap"><SectionLabel index="05">HAVE SOMETHING IN MIND?</SectionLabel><div className="contact-main"><h2>Good work starts<br/>with a <em>conversation.</em></h2><a className="contact-circle" href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="Connect on LinkedIn"><ArrowUpRight size={34}/></a></div><div className="contact-bottom"><p>Open to learning opportunities, meaningful collaborations and conversations around software, AI, cloud and security.</p><div className="social-links"><a href={GITHUB} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a></div></div></div></section>
      </main>

      <footer className="footer wrap"><a className="brand" href="#top"><span className="brand-mark">R<span>.</span></span><span>RASIB ARSHAD</span></a><span>DESIGNED WITH INTENTION. BUILT TO EVOLVE.</span><a href="#top">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} MUHAMMAD RASIB ARSHAD</small></footer>
    </div>
  );
}

export default App;
