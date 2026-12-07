import { useEffect, useMemo, useRef, useState } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import { Badge } from "@astryxdesign/core/Badge";
import { Card } from "@astryxdesign/core/Card";
import { Heading, Text } from "@astryxdesign/core/Text";
import { projects, skills, journey, socials } from "./data.js";

const filters = ["All", "Android", "Productivity", "Web", "Linux"];
const nav = [["About","about"],["Skills","skills"],["Projects","projects"],["Journey","journey"],["Writing","mind"],["Contact","contact"]];
const Arrow = ({ diagonal = false }) => <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;

function SectionHeading({ index, eyebrow, title, description }) {
  return <div className="section-heading reveal">
    <div className="section-kicker"><span>{index}</span><span>{eyebrow}</span></div>
    <Heading level={2} className="section-title">{title}</Heading>
    {description && <Text type="large" color="secondary" className="section-description">{description}</Text>}
  </div>;
}

function ProjectVisual({ project }) {
  return <div className={"project-visual visual-" + project.visual} role="img" aria-label={project.visualLabel}>
    <div className="visual-grid" />
    <div className="visual-topline"><span>MAHEEM / LAB</span><span>{project.number} — 07</span></div>
    {project.visual === "meemo" && <div className="visual-content meemo-ui"><span className="visual-orbit">m</span><strong>How can I help?</strong><small>Voice · Text · Actions</small><div className="visual-input">Ask me anything <i>↗</i></div></div>}
    {project.visual === "mindvault" && <div className="visual-content vault-ui"><div className="vault-sidebar"><i/><i/><i/><i/></div><div className="vault-page"><small>YOUR SECOND BRAIN</small><strong>Capture.<br/>Connect.<br/><em>Recall.</em></strong><span>Ideas, organised.</span></div></div>}
    {project.visual === "rgb" && <div className="visual-content rgb-ui"><div className="rgb-wheel"/><strong>RGB CONTROL</strong><small>Color · Brightness · Mode</small></div>}
    {project.visual === "laptop" && <div className="visual-content laptop-ui"><div className="laptop-screen"><span>DEVICE INSPECTION</span><strong>01 / 10</strong><small>Inspect · Record · Decide</small><div className="check-lines"><i/><i/><i/></div></div><div className="laptop-base"/></div>}
    {project.visual === "monitor" && <div className="visual-content monitor-ui"><div className="monitor-head"><strong>SYS .</strong><span>LIVE TELEMETRY</span></div><div className="monitor-stats"><b>CPU<strong>24%</strong></b><b>GPU<strong>18%</strong></b><b>MEM<strong>6.2 GB</strong></b></div><div className="monitor-chart">{Array.from({length:12},(_,i)=><i key={i}/>)}</div></div>}
    {project.visual === "network" && <div className="visual-content network-ui"><div className="network-arrow">↕</div><strong>NETWORK</strong><div className="network-speeds"><span>↓ 42.8 Mbps</span><span>↑ 8.4 Mbps</span></div></div>}
    {project.visual === "thoughts" && <div className="visual-content thoughts-ui"><span>FIELD NOTES / 001</span><strong>Thought<br/><em>→ Draft</em><br/>→ Create</strong><small>A space for unfinished ideas.</small></div>}
    <div className="visual-label">{project.visualLabel}</div>
  </div>;
}

function ProjectCard({ project }) {
  return <Card className="project-card" elevation="low">
    <ProjectVisual project={project}/>
    <div className="project-body">
      <div className="project-meta"><span>{project.number} / 07 · {project.eyebrow}</span><Badge variant={project.status === "Active project" ? "success" : "neutral"} label={project.status}/></div>
      <Heading level={3} className="project-title">{project.name}</Heading>
      <Text type="body" color="secondary" className="project-description">{project.description}</Text>
      <div className="project-stack">{project.stack.map(item=><span key={item}>{item}</span>)}</div>
      {project.href ? <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer">Explore repository <Arrow diagonal/></a> : <span className="project-link project-link-muted">Private repository <Arrow diagonal/></span>}
    </div>
  </Card>;
}

export default function App() {
  const [theme,setTheme] = useState(()=>{try{return localStorage.getItem("maheem-theme")==="light"?"light":"dark";}catch{return "dark";}});
  const [filter,setFilter] = useState("All");
  const [menuOpen,setMenuOpen] = useState(false);
  const [commandOpen,setCommandOpen] = useState(false);
  const [commandQuery,setCommandQuery] = useState("");
  const [activeSection,setActiveSection] = useState("home");
  const menuTriggerRef = useRef(null);
  const menuWasOpenRef = useRef(false);
  const commandTriggerRef = useRef(null);
  const visibleProjects = useMemo(()=>filter==="All"?projects:projects.filter(project=>project.category===filter),[filter]);

  useEffect(()=>{
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content",theme==="dark"?"#100b0e":"#f2eae4");
    try{localStorage.setItem("maheem-theme",theme);}catch{/* Storage is optional. */}
  },[theme]);

  useEffect(()=>{
    if(!("IntersectionObserver" in window)){document.querySelectorAll(".reveal").forEach(el=>el.classList.add("is-visible"));return;}
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("is-visible");if(entry.target.id)setActiveSection(entry.target.id);}
    }),{rootMargin:"-18% 0px -65% 0px",threshold:0.01});
    document.querySelectorAll(".reveal, main section[id]").forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[]);

  useEffect(()=>{
    const onScroll=()=>document.querySelector(".back-to-top")?.classList.toggle("visible",window.scrollY>500);
    window.addEventListener("scroll",onScroll,{passive:true});onScroll();
    return ()=>window.removeEventListener("scroll",onScroll);
  },[]);

  useEffect(()=>{
    const onKeyDown=event=>{
      if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();setCommandOpen(value=>!value);}
      if(event.key==="Escape"){setCommandOpen(false);setMenuOpen(false);}
      if(event.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement?.tagName)){event.preventDefault();setCommandOpen(true);}
    };
    window.addEventListener("keydown",onKeyDown);
    return ()=>window.removeEventListener("keydown",onKeyDown);
  },[]);

  useEffect(()=>{
    if(!commandOpen)return;
    setCommandQuery("");
    document.getElementById("command-search")?.focus();
    const trapFocus=event=>{
      if(event.key!=="Tab")return;
      const dialog=document.querySelector(".command-dialog");
      const focusable=[...dialog.querySelectorAll("button:not([disabled]),input:not([disabled]),a[href]")];
      if(!focusable.length)return;
      const first=focusable[0],last=focusable[focusable.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    };
    window.addEventListener("keydown",trapFocus);
    return ()=>{
      window.removeEventListener("keydown",trapFocus);
      commandTriggerRef.current?.focus();
    };
  },[commandOpen]);

  useEffect(()=>{
    if(menuOpen){
      menuWasOpenRef.current=true;
      document.querySelector("#mobile-navigation a")?.focus();
    }else if(menuWasOpenRef.current){
      menuWasOpenRef.current=false;
      menuTriggerRef.current?.focus();
    }
  },[menuOpen]);

  const navigateTo=id=>{setCommandOpen(false);setMenuOpen(false);document.getElementById(id)?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});};
  const commands=[...nav.map(([label,id])=>({label:"Go to "+label,id})),{label:"Toggle appearance",action:"theme"},{label:"Back to top",id:"home"}];
  const filteredCommands=commands.filter(item=>item.label.toLowerCase().includes(commandQuery.toLowerCase()));

  return <Theme theme={neutralTheme} mode={theme}><div className="site-shell">
    <div className="ambient ambient-one" aria-hidden="true"/><div className="ambient ambient-two" aria-hidden="true"/>
    <header className="site-header" id="header">
      <a className="brand" href="#home" aria-label="MAHEEM home"><span className="brand-mark">M.</span><span>MAHEEM<small>PERSONAL PORTFOLIO</small></span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label,id])=><a key={id} className={activeSection===id?"active":""} href={"#"+id}>{label}</a>)}</nav>
      <div className="header-actions">
        <button ref={commandTriggerRef} className="icon-button command-trigger" type="button" aria-label="Open command menu" onClick={()=>setCommandOpen(true)}><span>⌘</span><kbd>K</kbd></button>
        <button className="icon-button theme-toggle" type="button" aria-label={theme==="dark"?"Switch to light theme":"Switch to dark theme"} onClick={()=>setTheme(value=>value==="dark"?"light":"dark")}>{theme==="dark"?"☼":"☾"}</button>
        <button ref={menuTriggerRef} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen?"Close navigation":"Open navigation"} onClick={()=>setMenuOpen(value=>!value)}><span/><span/></button>
      </div>
      <nav className={"mobile-nav "+(menuOpen?"open":"")} id="mobile-navigation" aria-label="Mobile navigation" aria-hidden={!menuOpen} inert={!menuOpen}>
        {nav.map(([label,id])=><a key={id} href={"#"+id} onClick={()=>setMenuOpen(false)}>{label}<Arrow/></a>)}
      </nav>
    </header>

    <main id="main-content">
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot"/> Currently exploring Android &amp; APIs</div>
          <p className="hero-pretitle">DEVELOPER <i>·</i> WRITER <i>·</i> PROBLEM SOLVER</p>
          <Heading level={1} type="display-1" className="hero-title">Curiosity<br/><em>into creation.</em></Heading>
          <Text type="large" color="secondary" className="hero-description">I build things that make life simpler — and explore ideas that make life more interesting.</Text>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <Arrow diagonal/></a><a className="button button-quiet" href="#about">A little about me <Arrow/></a></div>
          <div className="hero-footnote"><span>BASED IN BANGLADESH</span><span>BUILDING WITH CURIOSITY</span></div>
        </div>
        <div className="hero-art">
          <div className="hero-frame"><div className="hero-frame-top"><span>MAHEEM / 2026</span><span>01 — 06</span></div><div className="portrait-wrap"><img src="/assets/profile.jpg" alt="Portrait of Maruf Allam Mahim" fetchPriority="high"/></div><div className="portrait-caption"><div><span>THE PERSON BEHIND THE PIXELS</span><strong>Maruf Allam Mahim</strong></div><span className="caption-mark">M.</span></div></div>
          <div className="floating-note"><span>01 / A NOTE TO SELF</span><strong>Stay curious.<br/>Keep building.</strong></div><div className="orbit orbit-a" aria-hidden="true"/><div className="orbit orbit-b" aria-hidden="true"/>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><i>↓</i></a>
      </section>

      <section className="section-wrap about-section" id="about">
        <SectionHeading index="01" eyebrow="A little about me" title={<>Curious by nature.<br/><em>Builder by choice.</em></>}/>
        <div className="about-grid reveal"><div className="about-lead"><p>I'm a Computer Science student at Thakurgaon Polytechnic Institute. I'm not particularly obsessed with the clock. But when an idea gets stuck in my head, it keeps circling around until I understand it — or build something that solves it.</p></div><div className="about-detail"><p>Technology became my choice because I love making things simpler. From small tools that remove friction from everyday life to Android applications built from an idea, I enjoy exploring how things work and turning curiosity into something useful.</p><p>Outside code, you'll often find me with a book. My first novel was <em>Dutta</em> by Sarat Chandra Chattopadhyay. Reading, writing and observing the world quietly shape the way I build.</p><div className="signature">MAHEEM <span>01 — 06</span></div></div></div>
        <div className="quote-strip reveal"><span>“</span><p>Behind every dream I carry, there is someone I look up to. My father is my real hero.</p><small>PERSONAL NOTE / 001</small></div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <SectionHeading index="02" eyebrow="Tools of the craft" title={<>Things I <em>work with.</em></>} description="Learning never really has a final version. These are the tools I use, and the areas I'm exploring."/>
        <div className="skills-layout reveal"><div className="terminal-card"><div className="terminal-top"><span/><span/><span/><small>maheem@curious-mind :~</small></div><div className="terminal-content"><p><i>$</i> whoami</p><strong>maheem</strong><p><i>$</i> build --ideas</p><strong className="terminal-response">Always in progress<span>_</span></strong><p><i>$</i> cat learning.md</p><strong>Java → Kotlin → Android</strong></div></div><div className="skill-groups">{skills.map((group,index)=><div className="skill-group" key={group.title}><span className="skill-index">0{index+1}</span><div><h3>{group.title}</h3><div className="skill-items">{group.items.map(item=><span key={item}>{item}</span>)}</div></div></div>)}</div></div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <SectionHeading index="03" eyebrow="Selected work" title={<>Ideas I turned<br/><em>into projects.</em></>} description="A growing collection of apps, utilities and experiments — each one started with a question worth exploring."/>
        <div className="project-toolbar reveal"><div className="filter-list" role="group" aria-label="Filter projects">{filters.map(item=><button key={item} type="button" className={filter===item?"filter active":"filter"} aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item}</button>)}</div><span className="project-count" aria-live="polite">{String(visibleProjects.length).padStart(2,"0")} PROJECTS</span></div>
        <div className="project-grid">{visibleProjects.map(project=><ProjectCard project={project} key={project.id}/>)}</div>
      </section>

      <section className="section-wrap journey-section" id="journey">
        <SectionHeading index="04" eyebrow="The journey so far" title={<>Still learning.<br/><em>Still building.</em></>}/>
        <div className="journey-layout reveal"><div className="journey-intro"><p>Every project is a snapshot of something I wanted to understand. The path is still unfolding — and that's the interesting part.</p><div className="journey-current"><span>NOW EXPLORING</span><strong>Java → Kotlin → Android</strong><small>Learning by building, one experiment at a time.</small></div></div><div className="timeline">{journey.map(item=><article className="timeline-item" key={item.number}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.body}</p></div></article>)}</div></div>
      </section>

      <section className="section-wrap mind-section" id="mind">
        <SectionHeading index="05" eyebrow="From my mind" title={<>Code is one language.<br/><em>Stories are another.</em></>}/>
        <div className="mind-grid reveal"><article className="book-panel"><span className="panel-kicker">BOOKS &amp; STORIES</span><h3>Where my imagination likes to wander.</h3><p>My first novel was <em>Dutta</em> by Sarat Chandra Chattopadhyay. I have also explored his works extensively and read the Feluda collection.</p><div className="book-spines"><span>DUTTA</span><span>FELUDA</span><span>শরৎচন্দ্র</span></div></article><article className="thought-panel"><span className="panel-kicker">A THOUGHT / 001</span><blockquote>“Hard work is difficult to begin, but its taste is worth everything.”</blockquote><div className="thought-bottom"><span>MY APPROACH</span><p>When something gets stuck in my head, I don't like leaving it there. I keep exploring until the question becomes an answer, a tool, a story — or at least a better question.</p></div></article></div>
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div className="contact-card reveal"><div className="contact-topline"><span>06 — LET'S CONNECT</span><span>OPEN TO INTERESTING IDEAS</span></div><div className="contact-main"><div><p className="contact-eyebrow">HAVE AN IDEA?</p><Heading level={2} type="display-2" className="contact-title">Let's make<br/><em>it real.</em></Heading><Text type="large" color="secondary">I'm interested in ideas, technology, Android development and creative projects. If you want to say hello, collaborate or simply talk about something interesting, my inbox is open.</Text></div><div className="contact-action"><a className="email-link" href="mailto:marufallammahim@yahoo.com">marufallammahim@yahoo.com <Arrow diagonal/></a><span>Usually happy to hear from curious minds.</span></div></div><div className="social-links">{socials.map(([label,href])=><a key={label} href={href} target="_blank" rel="noopener noreferrer">{label} <Arrow diagonal/></a>)}</div></div>
      </section>
    </main>

    <footer className="site-footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark">M.</span><span>MAHEEM<small>MADE WITH CURIOSITY</small></span></a><p>© {new Date().getFullYear()} Maruf Allam Mahim. Built with intention.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    <button className="back-to-top" type="button" aria-label="Back to top" onClick={()=>navigateTo("home")}>↑</button>
    {commandOpen&&<div className="command-backdrop" onMouseDown={event=>{if(event.target===event.currentTarget)setCommandOpen(false);}}><div className="command-dialog" role="dialog" aria-modal="true" aria-labelledby="command-title"><div className="command-heading"><span id="command-title">QUICK NAVIGATION</span><button type="button" aria-label="Close command menu" onClick={()=>setCommandOpen(false)}>×</button></div><label className="sr-only" htmlFor="command-search">Search navigation commands</label><input id="command-search" value={commandQuery} onChange={event=>setCommandQuery(event.target.value)} placeholder="Where would you like to go?"/><div className="command-results">{filteredCommands.map(item=><button type="button" key={item.label} onClick={()=>{if(item.action==="theme"){setTheme(value=>value==="dark"?"light":"dark");setCommandOpen(false);}else navigateTo(item.id);}}>{item.label}<Arrow/></button>)}{filteredCommands.length===0&&<p>No matching commands.</p>}</div><div className="command-hint"><kbd>ESC</kbd> to close <kbd>↵</kbd> to select</div></div></div>}
  </div></Theme>;
}
