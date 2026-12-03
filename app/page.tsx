import type { LucideIcon } from "lucide-react";
import {
  Blocks,
  BrainCircuit,
  Building2,
  Check,
  Cloud,
  Code2,
  Database,
  FileText,
  GitBranch,
  GraduationCap,
  Layers3,
  Lightbulb,
  Mail,
  MapPin,
  MessageSquareText,
  Monitor,
  Phone,
  Presentation,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  Wrench,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { navigation } from "@/components/navigation";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

type Service = { icon: LucideIcon; title: string; intro: string; features: string[] };
type TechnologyGroup = { icon: LucideIcon; name: string; description: string; tools: string[] };

const services: Service[] = [
  {
    icon: GraduationCap,
    title: "Student Project Mentoring",
    intro: "Domain-based guidance for college projects students can build, understand and present with confidence.",
    features: ["Topic and domain selection", "Architecture and implementation", "Testing and project demo", "Documentation guidance", "PPT and presentation guidance"],
  },
  {
    icon: Building2,
    title: "Small Business Software",
    intro: "Practical digital tools for small industries and growing teams.",
    features: ["Business websites", "Operations dashboards", "Workflow applications", "REST APIs and databases", "Deployment guidance"],
  },
  {
    icon: BrainCircuit,
    title: "AI, ML & Deep Learning",
    intro: "Guided prototypes and intelligent features shaped around a clear problem.",
    features: ["Machine learning applications", "Deep learning prototypes", "Computer vision", "Natural language processing", "Generative AI applications"],
  },
  {
    icon: Code2,
    title: "Web & App Development",
    intro: "Modern applications for student ideas and real business needs.",
    features: ["Full-stack web apps", "Mobile applications", "Frontend and backend", "Database design", "Testing and deployment"],
  },
];

const technologies: TechnologyGroup[] = [
  {
    icon: Monitor,
    name: "Frontend",
    description: "Fast, accessible web interfaces.",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    icon: Workflow,
    name: "Backend & APIs",
    description: "Application logic and connected services.",
    tools: ["Node.js", "NestJS", "Python", "FastAPI", "REST APIs"],
  },
  {
    icon: Database,
    name: "Data & Storage",
    description: "Structured data and intelligent search.",
    tools: ["PostgreSQL", "MySQL", "Supabase", "pgvector"],
  },
  {
    icon: BrainCircuit,
    name: "AI & ML",
    description: "Models for learning and prediction.",
    tools: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "Hugging Face Transformers"],
  },
  {
    icon: Sparkles,
    name: "Generative AI",
    description: "Retrieval and agent-based applications.",
    tools: ["OpenAI API", "Gemini API", "LangChain", "RAG", "AI agents"],
  },
  {
    icon: Smartphone,
    name: "Mobile",
    description: "Apps across mobile platforms.",
    tools: ["Flutter", "Dart", "React Native", "Expo"],
  },
  {
    icon: Cloud,
    name: "Cloud & DevOps",
    description: "Delivery, automation and hosting.",
    tools: ["Docker", "GitHub Actions", "Vercel", "Cloudflare Workers"],
  },
  {
    icon: Wrench,
    name: "Tools & Testing",
    description: "Collaboration and quality checks.",
    tools: ["Git", "GitHub", "Postman", "Playwright", "Figma"],
  },
];

const process = [
  { name: "Choose", text: "Select a useful domain and define the project goal." },
  { name: "Plan", text: "Map features, research needs and architecture." },
  { name: "Build", text: "Implement the solution in clear, testable steps." },
  { name: "Document", text: "Explain the work with clear records and slides." },
  { name: "Present", text: "Test, demonstrate and communicate the outcome." },
];

const solutions = [
  { icon: Monitor, name: "Business websites", detail: "Clear, responsive online experiences for local companies." },
  { icon: Blocks, name: "Operations dashboards", detail: "Simple views of work, data and day-to-day activity." },
  { icon: Workflow, name: "Workflow tools", detail: "Focused applications that make routine tasks easier." },
  { icon: BrainCircuit, name: "AI-assisted prototypes", detail: "Explore useful intelligence around a specific problem." },
  { icon: Smartphone, name: "Mobile experiences", detail: "Practical apps for teams and customers." },
];

const advantages = [
  { icon: GraduationCap, label: "Guidance matched to college projects" },
  { icon: Layers3, label: "Modern technology stack" },
  { icon: Check, label: "Hands-on implementation" },
  { icon: ShieldCheck, label: "Practical business architecture" },
  { icon: FileText, label: "Clear documentation support" },
  { icon: MessageSquareText, label: "Individual technical guidance" },
];

function SectionTitle({ label, title, description, light = false }: { label: string; title: string; description?: string; light?: boolean }) {
  return <div className={`section-title${light ? " title-light" : ""}`}><span className="eyebrow">{label}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

function HeroVisual() {
  return (
    <div className="hero-visual" role="img" aria-label="Illustration combining a software dashboard, code and connected system architecture">
      <div className="visual-rail" aria-hidden="true"><span>PRODUCT</span><span>INTELLIGENCE</span><span>ENGINEERING</span></div>
      <div className="app-window" aria-hidden="true">
        <div className="app-window-top"><span className="window-symbol"><span /> <span /> <span /></span><span>innovexa / workspace</span><span className="top-right"><Layers3 size={15} /></span></div>
        <div className="app-window-main">
          <div className="app-sidebar"><span className="sidebar-active"><Blocks size={15} /></span><span><Monitor size={15} /></span><span><Database size={15} /></span><span><Workflow size={15} /></span></div>
          <div className="app-dashboard"><div className="dashboard-kicker">SOLUTION OVERVIEW</div><div className="dashboard-title">Build what&apos;s next.</div><div className="dashboard-row"><div className="dashboard-chart"><span /><span /><span /><span /><span /><span /><span /></div><div className="dashboard-network"><i /><i /><i /><i /><i /><b /><b /><b /></div></div><div className="dashboard-bottom"><span><Code2 size={13} /> Application</span><span><BrainCircuit size={13} /> Intelligence</span><span><GitBranch size={13} /> Deployment</span></div></div>
        </div>
      </div>
      <div className="code-note" aria-hidden="true"><span>solution.ts</span><code><i>const</i> idea = design();<br /><i>const</i> future = build(idea);</code></div>
      <div className="visual-caption" aria-hidden="true"><span className="caption-line" /> SOFTWARE × INTELLIGENCE</div>
    </div>
  );
}

export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main">
      <section id="home" className="hero section-anchor">
        <div className="container hero-grid">
          <div className="hero-copy"><span className="hero-kicker"><span /> FOR STUDENTS & SMALL INDUSTRIES</span><h1>Build a Project You <em>Understand.</em> Create Software That Works.</h1><p>From college project ideas to practical business software, we help shape the domain, build the solution, and prepare the documentation and presentation that explain it clearly.</p><div className="hero-actions"><a className="button" href="#projects">Explore Student Projects</a><a className="button button-outline" href="#solutions">For Small Industries</a></div></div>
          <HeroVisual />
        </div>
        <div className="container hero-bottom"><span>DOMAIN-BASED PROJECTS</span><span>DOCUMENTATION & PRESENTATION</span><span>SMALL BUSINESS SOFTWARE</span></div>
      </section>

      <section className="audience-section" aria-label="Choose your project path"><div className="container audience-grid"><Reveal><article className="audience-card audience-student"><span className="audience-icon"><GraduationCap size={27} /></span><span className="audience-label">FOR COLLEGE STUDENTS</span><h2>Make your final-year project count.</h2><p>Choose a relevant domain, learn the implementation, and prepare a clear report, PPT and project demonstration.</p><a href="#projects">Explore student support</a></article></Reveal><Reveal><article className="audience-card audience-business"><span className="audience-icon"><Building2 size={27} /></span><span className="audience-label">FOR SMALL INDUSTRIES</span><h2>Get practical software for real work.</h2><p>Explore websites, dashboards, workflow tools and focused AI features shaped around your business needs.</p><a href="#solutions">Explore business solutions</a></article></Reveal></div></section>

      <section id="projects" className="section project-section section-anchor"><div className="container project-grid"><Reveal><div className="project-editorial"><span className="eyebrow">COLLEGE PROJECT SUPPORT</span><h2>From domain choice<br />to final demo.</h2><p>Explore AI, web, mobile and data projects with guidance through planning, implementation, testing, documentation and presentation. Students build and understand their own work.</p><div className="project-domains" aria-label="Example project domains"><span>AI & ML</span><span>Web applications</span><span>Mobile apps</span><span>Data dashboards</span></div><a className="button button-white" href="#contact">Discuss a Student Project</a></div></Reveal><Reveal><div className="project-steps"><div><span><Lightbulb size={22} /></span><strong>Choose a suitable domain</strong><p>Match your interests and course goals to a practical idea.</p></div><div><span><Code2 size={22} /></span><strong>Build and test</strong><p>Work through the architecture, code, testing and demo.</p></div><div><span><FileText size={22} /></span><strong>Prepare documentation</strong><p>Learn to explain the design, method, results and limits.</p></div><div><span><Presentation size={22} /></span><strong>Present your project</strong><p>Structure your PPT and practice a clear demonstration.</p></div></div></Reveal></div></section>

      <section id="about" className="section about-section section-anchor"><div className="container about-grid">
        <Reveal><div className="about-composition"><div className="about-top"><span>GK INNOVEXA / HOW WE WORK</span><Sparkles size={21} /></div><div className="about-core"><span>Idea</span><div className="core-line" /><strong>BUILD</strong><div className="core-line" /><span>Explain</span></div><div className="about-bottom">Understand each step. Make it useful.</div></div></Reveal>
        <Reveal><SectionTitle label="ABOUT GK INNOVEXA" title="Project guidance with a real engineering mindset." /><p className="about-lead">GK Innovexa brings together practical software development and technical mentoring. We help students turn domain-based ideas into projects they can explain, while helping small industries explore useful digital tools.</p><div className="about-pillars"><div><span><Lightbulb size={19} /></span><strong>Domain-led planning</strong></div><div><span><Code2 size={19} /></span><strong>Hands-on development</strong></div><div><span><Presentation size={19} /></span><strong>Clear reports and PPTs</strong></div><div><span><Building2 size={19} /></span><strong>Practical business solutions</strong></div></div></Reveal>
      </div></section>

      <section id="services" className="section services-section section-anchor"><div className="container"><Reveal><div className="section-intro"><SectionTitle label="HOW WE CAN HELP" title="Support from first idea to working project." description="Find guidance for college projects and focused development for small business needs, backed by modern web, mobile and AI skills." /><a className="text-link" href="#contact">Discuss your requirements</a></div></Reveal><div className="services-grid">{services.map(({ icon: Icon, title, intro, features }, index) => <Reveal key={title} delay={index % 4}><article className="service-card"><div className="service-head"><span className="service-icon"><Icon size={25} strokeWidth={1.8} /></span><span className="service-rule" /></div><h3>{title}</h3><p>{intro}</p><ul>{features.map(feature => <li key={feature}><Check size={15} />{feature}</li>)}</ul></article></Reveal>)}</div></div></section>

      <section id="technologies" className="section tech-section section-anchor">
        <div className="container">
          <Reveal>
            <div className="tech-intro">
              <SectionTitle
                label="TECHNOLOGY OPTIONS"
                title="Modern tools for your next project."
                description="Explore current web, AI, mobile and cloud technologies. We choose a stack around the project goal and learning needs."
              />
            </div>
          </Reveal>
          <div className="tech-grid">
            {technologies.map(({ icon: Icon, name, description, tools }, index) => (
              <Reveal key={name} delay={index % 4}>
                <article className="tech-group">
                  <div className="tech-group-head"><Icon size={22} strokeWidth={1.8} /><h3>{name}</h3></div>
                  <p className="tech-group-description">{description}</p>
                  <div className="tech-tools">{tools.map(tool => <span key={tool}>{tool}</span>)}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      <section className="section process-section"><div className="container"><Reveal><SectionTitle label="PROJECT WORKFLOW" title="A clear route from topic to presentation." description="The same structured process helps a student project move forward and keeps a small business build focused on its goal." /></Reveal><div className="process-track">{process.map((step, index) => <Reveal key={step.name} delay={index}><div className="process-step"><span className="process-node" /><span className="process-index">0{index + 1}</span><h3>{step.name}</h3><p>{step.text}</p></div></Reveal>)}</div></div></section>

      <section id="solutions" className="section solutions-section section-anchor"><div className="container"><Reveal><div className="section-intro"><SectionTitle label="FOR SMALL INDUSTRIES" title="Digital tools sized for real business needs." description="These are illustrative solution categories to help you picture a useful project, not claims about completed client work." /></div></Reveal><div className="solutions-layout"><Reveal><div className="solution-feature"><span className="solution-overline">ILLUSTRATIVE SOLUTION AREAS</span><div className="feature-motif"><Building2 size={66} strokeWidth={1.2} /><span /><span /><span /></div><h3>Practical software. Clear purpose.</h3><p>Start with the work your team needs to do, then shape a website, application or intelligent feature around it.</p></div></Reveal><div className="solution-list">{solutions.map(({ icon: Icon, name, detail }, index) => <Reveal key={name} delay={index}><article><span className="solution-list-icon"><Icon size={21} strokeWidth={1.7} /></span><div><h3>{name}</h3><p>{detail}</p></div></article></Reveal>)}</div></div></div></section>

      <section className="section why-section"><div className="container why-grid"><Reveal><SectionTitle label="WHY GK INNOVEXA" title="Guidance that connects learning with real use." description="College projects need understanding and a strong presentation. Small businesses need simple, dependable software. We give each project a clear path and practical technical foundation." /><a className="button button-outline" href="#contact">Tell Us Your Idea</a></Reveal><div className="why-list">{advantages.map(({ icon: Icon, label }, index) => <Reveal key={label} delay={index % 3}><div className="why-item"><span><Icon size={22} strokeWidth={1.7} /></span><strong>{label}</strong></div></Reveal>)}</div></div></section>

      <section id="contact" className="section contact-section section-anchor"><div className="container contact-grid"><Reveal><SectionTitle label="START YOUR PROJECT" title="Tell us what you want to build." description="Share your course project domain or your small business challenge. A clear starting point helps shape the right guidance or software scope." /><div className="contact-details"><div><Mail size={19} /><span><strong>Official email</strong><small>To be provided</small></span></div><div><Phone size={19} /><span><strong>Phone number</strong><small>To be provided</small></span></div><div><MapPin size={19} /><span><strong>Location</strong><small>To be provided</small></span></div></div><p className="contact-availability">Official contact and social links will be added when available.</p></Reveal><Reveal><div className="form-card"><div className="form-card-heading"><MessageSquareText size={21} /><div><h3>Project inquiry</h3><p>Tell us whether this is a student or business project.</p></div></div><ContactForm /></div></Reveal></div></section>
    </main>
    <footer className="footer"><Reveal><div className="container footer-main"><div className="footer-brand"><a className="brand brand-light" href="#home"><span className="brand-mark" aria-hidden="true"><span>GK</span></span><span className="brand-name"><strong>GK</strong><span>Innovexa</span></span></a><p>GK Innovexa Technologies</p><span>Build. Innovate. Transform.</span></div><div className="footer-column"><h3>Navigate</h3>{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</div><div className="footer-column"><h3>Services</h3>{services.map(item => <a key={item.title} href="#services">{item.title}</a>)}</div><div className="footer-column"><h3>Technologies & Contact</h3><a href="#technologies">Explore the technology stack</a><span>Official email: To be provided</span><span>Phone: To be provided</span><span>Location: To be provided</span><span>Social links: To be provided</span></div></div></Reveal><div className="container footer-bottom"><span>© {new Date().getFullYear()} GK Innovexa Technologies. All rights reserved.</span><a href="#home">Back to top</a></div></footer>
  </>;
}
