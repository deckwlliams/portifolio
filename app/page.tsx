"use client";

import {
  ArrowRight, ArrowUp, Braces, Check, ChevronRight, Code2, Database,
  Download, ExternalLink, GitBranch as Github, Globe2, Aperture as Instagram, Layers3, Network as Linkedin,
  Mail, Menu, MessageCircle, MonitorSmartphone, Rocket, Send, Server,
  Smartphone, Sparkles, Terminal, X, Zap
} from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";

const LINKS = {
  github: "https://github.com/deckwlliams",
  linkedin: "https://www.linkedin.com/in/placeholder-derick",
  instagram: "https://www.instagram.com/placeholder-derick",
  email: "mailto:derick.placeholder@email.com",
  whatsapp: "https://wa.me/5500000000000?text=Ol%C3%A1%2C%20Derick!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.",
  resume: "#curriculo-placeholder",
};

const skillGroups = [
  { title: "Front-End", icon: MonitorSmartphone, items: [["HTML5", "Experiência prática"], ["CSS3", "Experiência prática"], ["Tailwind CSS", "Intermediário"], ["JavaScript", "Intermediário"], ["React", "Estudando"], ["UI/UX", "Experiência prática"]] },
  { title: "Backend", icon: Server, items: [["Java", "Intermediário"], ["Spring Boot", "Experiência prática"], ["API REST", "Experiência prática"], ["JPA & Hibernate", "Experiência prática"], ["MySQL", "Intermediário"], ["H2 Database", "Experiência prática"]] },
  { title: "Mobile", icon: Smartphone, items: [["Swift", "Estudando"], ["SwiftUI", "Estudando"], ["Flutter", "Estudando"], ["Dart", "Estudando"], ["Android", "Experiência prática"]] },
  { title: "Ferramentas", icon: Terminal, items: [["Git", "Experiência prática"], ["GitHub", "Experiência prática"], ["Figma", "Intermediário"], ["VS Code", "Experiência prática"], ["IntelliJ IDEA", "Experiência prática"], ["Android Studio", "Experiência prática"]] },
];

const projects = [
  {
    id: "fintech", number: "01", category: "Front-End • Finanças", title: "Fintech Dashboard",
    description: "Dashboard financeiro responsivo para visualizar saldo, entradas, saídas e movimentações com clareza.",
    long: "Uma interface financeira completa, desenhada para transformar dados complexos em decisões simples. A experiência se adapta do desktop ao celular, preservando hierarquia, contexto e velocidade.",
    challenge: "Organizar indicadores, gráficos e transações sem sobrecarregar a interface em telas pequenas.",
    solution: "Arquitetura visual modular, navegação adaptável e gráficos interativos com foco em leitura rápida.",
    learning: "Design de dashboards, visualização de dados, responsividade avançada e componentes reutilizáveis.",
    tags: ["HTML5", "Tailwind", "JavaScript", "Chart.js"], github: "https://github.com/deckwlliams/ProjetoFintech",
    demo: "https://example.com/demo-fintech", icon: Database, tone: "blue",
  },
  {
    id: "spring", number: "02", category: "Full Stack • Backend", title: "Sistema de Gerenciamento Web",
    description: "Aplicação com cadastro, autenticação, API REST e persistência de dados em MySQL.",
    long: "Sistema Full Stack que conecta uma interface web objetiva a uma base backend sólida em Java, cobrindo o fluxo completo de usuários e dados.",
    challenge: "Garantir uma comunicação segura e consistente entre interface, autenticação, API e banco de dados.",
    solution: "Camadas bem definidas, operações CRUD, persistência com JPA/Hibernate e proteção de rotas.",
    learning: "Arquitetura em camadas, autenticação, modelagem de dados e integração Front-End/Backend.",
    tags: ["Java", "Spring Boot", "MySQL", "API REST"], github: "https://github.com/deckwlliams/MiniProjeto",
    demo: "https://example.com/detalhes-sistema", icon: Server, tone: "violet",
  },
  {
    id: "java", number: "03", category: "Lógica • Backend", title: "Estudos e Desafios em Java",
    description: "Exercícios de lógica, orientação a objetos, collections, streams e tratamento de exceções.",
    long: "Repositório vivo que documenta a evolução em Java por meio de desafios progressivos, conceitos fundamentais e boas práticas.",
    challenge: "Consolidar fundamentos de programação e aplicá-los em problemas com diferentes níveis de complexidade.",
    solution: "Trilha prática organizada por tópicos, com exercícios, refatorações e soluções documentadas.",
    learning: "POO, collections, streams, exceções, algoritmos e raciocínio para resolução de problemas.",
    tags: ["Java", "POO", "Collections", "Streams"], github: "https://github.com/deckwlliams/Estudos-de-Java",
    demo: "https://example.com/estudos-java", icon: Braces, tone: "cyan",
  },
];

const timeline = [
  ["Ensino Técnico em Tecnologia da Informação", "Formação técnica com projetos em desenvolvimento Web, Mobile, banco de dados e integração de sistemas."],
  ["Desenvolvimento iOS", "Estudos de Swift, SwiftUI, MapKit, MVVM, navegação, formulários e criação de aplicativos."],
  ["Desenvolvimento Backend", "Estudos e projetos utilizando Java, Spring Boot, APIs REST, JPA, Hibernate e MySQL."],
  ["Desenvolvimento Front-End", "Criação de interfaces responsivas utilizando HTML, CSS, JavaScript, Tailwind CSS e React."],
  ["Aprendizado contínuo", "Cursos, projetos pessoais, desafios de programação e evolução constante em Engenharia de Software."],
];

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return <a className="icon-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeProject, setActiveProject] = useState<typeof projects[number] | null>(null);
  const [formState, setFormState] = useState<"idle" | "loading" | "success">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const height = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--progress", `${height ? (window.scrollY / height) * 100 : 0}%`);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
    return () => { removeEventListener("scroll", onScroll); reveal.disconnect(); };
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    document.body.classList.add("modal-open");
    dialogRef.current?.focus();
    const close = (e: KeyboardEvent) => e.key === "Escape" && setActiveProject(null);
    addEventListener("keydown", close);
    return () => { document.body.classList.remove("modal-open"); removeEventListener("keydown", close); };
  }, [activeProject]);

  const submitForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    ["nome", "email", "assunto", "mensagem"].forEach((field) => {
      if (!String(data.get(field) || "").trim()) next[field] = "Preencha este campo.";
    });
    if (data.get("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email")))) next.email = "Informe um e-mail válido.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setFormState("loading");
    setTimeout(() => { setFormState("success"); e.currentTarget.reset(); }, 900);
  };

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <a href="#inicio" className="brand" aria-label="Derick Williams — início"><span>DW</span><i /></a>
          <nav className={`nav-links ${menuOpen ? "open" : ""}`} aria-label="Navegação principal">
            {["Início", "Sobre", "Habilidades", "Projetos", "Experiência", "Contato"].map((item) =>
              <a key={item} href={`#${item.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
            )}
            <a className="button small mobile-cta" href="#contato" onClick={() => setMenuOpen(false)}>Falar comigo</a>
          </nav>
          <a className="button small nav-cta" href="#contato">Falar comigo <ArrowRight size={16} /></a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <div className="eyebrow"><span className="status-dot" /> Olá, eu sou</div>
              <h1>Derick<br /><span>Williams</span></h1>
              <p className="role">Desenvolvedor Full Stack <span>/</span> Web • Mobile • Backend</p>
              <p className="hero-text">Crio aplicações Web, Mobile e Backend com interfaces modernas, código organizado e foco em <strong>performance.</strong></p>
              <div className="hero-actions">
                <a className="button primary" href="#projetos">Ver meus projetos <ArrowRight size={18} /></a>
                <a className="button ghost" href="#contato">Entrar em contato</a>
              </div>
              <div className="social-row">
                <span>Encontre-me</span><div className="line" />
                <IconLink href={LINKS.github} label="GitHub"><Github size={19} /></IconLink>
                <IconLink href={LINKS.linkedin} label="LinkedIn"><Linkedin size={19} /></IconLink>
                <IconLink href={LINKS.whatsapp} label="WhatsApp"><MessageCircle size={19} /></IconLink>
              </div>
            </div>
            <div className="hero-visual reveal" aria-label="Ilustração abstrata de desenvolvimento full stack">
              <div className="portrait-shell">
                <div className="portrait-grid" />
                <div className="code-window">
                  <div className="window-top"><i /><i /><i /><span>portfolio.tsx</span></div>
                  <code><b>const</b> developer = {"{"}<br />&nbsp; name: <em>&quot;Derick&quot;</em>,<br />&nbsp; focus: [<em>&quot;web&quot;</em>, <em>&quot;mobile&quot;</em>],<br />&nbsp; mindset: <em>&quot;always evolving&quot;</em><br />{"}"}</code>
                </div>
                <div className="floating-chip chip-a"><Code2 size={17} /> Front-End</div>
                <div className="floating-chip chip-b"><Server size={17} /> Backend</div>
                <div className="floating-chip chip-c"><Smartphone size={17} /> Mobile</div>
                <div className="monogram">DW</div>
              </div>
            </div>
          </div>
          <a href="#sobre" className="scroll-cue" aria-label="Rolar para Sobre mim"><span>SCROLL</span><i /></a>
        </section>

        <section id="sobre" className="section">
          <div className="container about-grid">
            <div className="section-heading reveal">
              <span className="kicker">01 — SOBRE</span>
              <h2>Tecnologia com <span>propósito.</span></h2>
            </div>
            <div className="about-copy reveal">
              <p className="lead">Sou Derick Williams, desenvolvedor apaixonado por tecnologia e pela criação de soluções digitais.</p>
              <p>Tenho experiência com desenvolvimento Web, Mobile e Backend, trabalhando com Java, Spring Boot, JavaScript, Tailwind CSS, Swift, Flutter, Python e bancos de dados.</p>
              <p>Busco evoluir por meio de projetos práticos, cursos e novos desafios — criando aplicações modernas, acessíveis e capazes de resolver problemas reais.</p>
              <a href={LINKS.resume} className="text-link">Baixar currículo <Download size={18} /></a>
            </div>
          </div>
          <div className="container mini-grid reveal">
            {[[Globe2, "Desenvolvimento Web"], [Smartphone, "Desenvolvimento Mobile"], [Server, "Backend e APIs"], [Rocket, "Aprendizado contínuo"]].map(([Icon, text], i) => {
              const C = Icon as typeof Globe2; return <article className="mini-card" key={String(text)}><span>0{i + 1}</span><C /><h3>{String(text)}</h3><ChevronRight /></article>;
            })}
          </div>
        </section>

        <section id="habilidades" className="section soft-section">
          <div className="container">
            <div className="section-heading center reveal"><span className="kicker">02 — STACK</span><h2>Tecnologias e <span>habilidades.</span></h2><p>Ferramentas que uso para transformar ideias em produtos digitais.</p></div>
            <div className="skills-grid">
              {skillGroups.map(({ title, icon: Icon, items }) => <article className="skill-group reveal" key={title}>
                <header><span><Icon /></span><h3>{title}</h3></header>
                <div>{items.map(([name, level]) => <div className="skill-row" key={name}><span className="skill-icon">{name.slice(0, 2).toUpperCase()}</span><strong>{name}</strong><small>{level}</small></div>)}</div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="projetos" className="section">
          <div className="container">
            <div className="section-heading split reveal"><div><span className="kicker">03 — PORTFÓLIO</span><h2>Projetos em <span>destaque.</span></h2></div><p>Alguns projetos que representam minha evolução no desenvolvimento de software.</p></div>
            <div className="projects-grid">
              {projects.map((project) => <article className={`project-card reveal ${project.tone}`} key={project.id} tabIndex={0} role="button" onClick={() => setActiveProject(project)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActiveProject(project)}>
                <div className="project-cover">
                  <span className="project-number">{project.number}</span><project.icon />
                  <div className="mock-lines"><i /><i /><i /></div>
                </div>
                <div className="project-body">
                  <small>{project.category}</small><h3>{project.title}</h3><p>{project.description}</p>
                  <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-actions">
                    <button onClick={(e) => { e.stopPropagation(); setActiveProject(project); }}>Ver projeto <ExternalLink size={16} /></button>
                    <a href={project.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} aria-label={`GitHub do projeto ${project.title}`}><Github size={18} /></a>
                  </div>
                </div>
              </article>)}
            </div>
            <div className="other-projects reveal">
              <h3>Outros projetos <span>Em construção & evolução</span></h3>
              <div>{["Landing Pages", "Aplicações Mobile", "API de produtos", "Conversor de moedas", "Lista de tarefas", "Interfaces responsivas"].map((item) => <a href="#contato" key={item}><Layers3 size={18} /><span>{item}</span><ArrowRight size={17} /></a>)}</div>
            </div>
          </div>
        </section>

        <section id="experiencia" className="section soft-section">
          <div className="container experience-grid">
            <div className="section-heading reveal"><span className="kicker">04 — JORNADA</span><h2>Experiência &<br /><span>formação.</span></h2><p>Uma trajetória construída com curiosidade, prática e evolução constante.</p></div>
            <div className="timeline">
              {timeline.map(([title, text], i) => <article className="timeline-item reveal" key={title}><span className="timeline-index">0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
            </div>
          </div>
        </section>

        <section className="section" id="servicos">
          <div className="container">
            <div className="section-heading center reveal"><span className="kicker">05 — SERVIÇOS</span><h2>Como posso <span>ajudar.</span></h2></div>
            <div className="services-grid">
              {[[Globe2, "Landing Pages", "Páginas modernas, rápidas e focadas em conversão."], [MonitorSmartphone, "Sites Institucionais", "Sites profissionais para fortalecer sua presença digital."], [Database, "Sistemas Web", "Soluções com Front-End, Backend e banco de dados."], [Smartphone, "Interfaces Responsivas", "Experiências adaptadas para qualquer dispositivo."]].map(([Icon, title, text]) => {
                const C = Icon as typeof Globe2; return <article className="service-card reveal" key={String(title)}><C /><h3>{String(title)}</h3><p>{String(text)}</p><a href={LINKS.whatsapp} target="_blank" rel="noreferrer">Solicitar orçamento <ArrowRight size={16} /></a></article>;
              })}
            </div>
            <div className="differentials reveal">{["Design moderno", "Responsividade", "Experiência mobile", "Código organizado", "Performance", "Comunicação clara", "Desenvolvimento personalizado", "Foco no usuário"].map((item) => <span key={item}><Check /> {item}</span>)}</div>
          </div>
        </section>

        <section className="stats-section">
          <div className="container stats-grid reveal">
            {[["10+", "projetos desenvolvidos"], ["15+", "tecnologias estudadas"], ["500+", "horas de prática"], ["∞", "evolução constante"]].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
        </section>

        <section id="contato" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-copy reveal">
              <span className="kicker">06 — CONTATO</span><h2>Vamos criar algo<br /><span>incrível juntos?</span></h2>
              <p>Estou disponível para oportunidades, projetos, parcerias e novos desafios. Entre em contato para conversarmos.</p>
              <div className="contact-links">
                <a href={LINKS.whatsapp}><MessageCircle /><span><small>WhatsApp</small>Iniciar conversa</span><ArrowRight /></a>
                <a href={LINKS.email}><Mail /><span><small>E-mail</small>derick.placeholder@email.com</span><ArrowRight /></a>
              </div>
              <div className="social-row">
                <IconLink href={LINKS.linkedin} label="LinkedIn"><Linkedin /></IconLink><IconLink href={LINKS.github} label="GitHub"><Github /></IconLink><IconLink href={LINKS.instagram} label="Instagram"><Instagram /></IconLink>
              </div>
            </div>
            <form className="contact-form reveal" onSubmit={submitForm} noValidate>
              <div className="field-pair">
                <label>Nome<input name="nome" placeholder="Como posso chamar você?" aria-invalid={!!errors.nome} />{errors.nome && <small>{errors.nome}</small>}</label>
                <label>E-mail<input name="email" type="email" placeholder="seu@email.com" aria-invalid={!!errors.email} />{errors.email && <small>{errors.email}</small>}</label>
              </div>
              <label>Assunto<input name="assunto" placeholder="Sobre o que vamos conversar?" aria-invalid={!!errors.assunto} />{errors.assunto && <small>{errors.assunto}</small>}</label>
              <label>Mensagem<textarea name="mensagem" rows={5} placeholder="Conte um pouco sobre sua ideia ou oportunidade..." aria-invalid={!!errors.mensagem} />{errors.mensagem && <small>{errors.mensagem}</small>}</label>
              <button className="button primary submit-button" disabled={formState === "loading"}>{formState === "loading" ? "Enviando..." : "Enviar mensagem"} <Send size={17} /></button>
              {formState === "success" && <p className="success-message" role="status"><Check /> Mensagem validada! Formulário pronto para integrar ao seu serviço de e-mail.</p>}
              <p className="form-note">Formulário demonstrativo — configure Formspree ou EmailJS antes da publicação final.</p>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-grid">
          <div><a href="#inicio" className="brand"><span>DW</span><i /></a><h3>Derick Williams</h3><p>Desenvolvedor Full Stack</p></div>
          <div><strong>Navegação</strong>{["Início", "Sobre", "Projetos", "Contato"].map((x) => <a key={x} href={`#${x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}`}>{x}</a>)}</div>
          <div><strong>Social</strong><a href={LINKS.github}>GitHub</a><a href={LINKS.linkedin}>LinkedIn</a><a href={LINKS.instagram}>Instagram</a></div>
          <a className="back-top" href="#inicio" aria-label="Voltar ao topo"><ArrowUp /></a>
        </div>
        <div className="container footer-bottom"><span>© 2026 Derick Williams. Todos os direitos reservados.</span><span>Desenvolvido com dedicação, código e criatividade. <Sparkles size={14} /></span></div>
      </footer>

      <a className="whatsapp-float" href={LINKS.whatsapp} target="_blank" rel="noreferrer" aria-label="Conversar pelo WhatsApp"><MessageCircle /><span>Vamos conversar?</span></a>

      {activeProject && <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setActiveProject(null)}>
        <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1} ref={dialogRef}>
          <button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Fechar detalhes do projeto"><X /></button>
          <div className={`modal-cover ${activeProject.tone}`}><activeProject.icon /><span>{activeProject.number}</span></div>
          <div className="modal-content">
            <small>{activeProject.category}</small><h2 id="modal-title">{activeProject.title}</h2><p className="modal-lead">{activeProject.long}</p>
            <div className="modal-details"><div><strong>O desafio</strong><p>{activeProject.challenge}</p></div><div><strong>A solução</strong><p>{activeProject.solution}</p></div><div><strong>Principais aprendizados</strong><p>{activeProject.learning}</p></div></div>
            <div className="tag-row">{activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="hero-actions"><a className="button primary" href={activeProject.github} target="_blank" rel="noreferrer"><Github size={17} /> Ver no GitHub</a><a className="button ghost" href={activeProject.demo} target="_blank" rel="noreferrer">Ver demonstração <ExternalLink size={17} /></a></div>
          </div>
        </div>
      </div>}
    </>
  );
}
