import { useEffect, useRef, useState } from 'react';
import AlpineLandscapeRenderer from './components/background/alpineLandscapeRenderer.js';
import { contact, profile, projects, skills, technologies } from './data/portfolioData.js';

const themes = ['day', 'afternoon', 'night'];
const email = contact.email;

function getSavedTheme() {
  try {
    const savedTheme = localStorage.getItem('retroalpine-theme');
    return themes.includes(savedTheme) ? savedTheme : 'day';
  } catch {
    return 'day';
  }
}

export default function App() {
  const [theme, setTheme] = useState(getSavedTheme);
  const [activeSection, setActiveSection] = useState('about');
  const [clock, setClock] = useState('');
  const [copyFeedback, setCopyFeedback] = useState('');
  const landscapeRef = useRef(null);
  const initialThemeRef = useRef(theme);

  useEffect(() => {
    const mainCanvas = document.getElementById('alpine-canvas');
    const transitionCanvas = document.getElementById('alpine-canvas-transition');
    landscapeRef.current = new AlpineLandscapeRenderer(mainCanvas, transitionCanvas);
    landscapeRef.current.currentTheme = initialThemeRef.current;
    landscapeRef.current.resize();
    return () => {
      landscapeRef.current.destroy();
      landscapeRef.current = null;
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (landscapeRef.current && landscapeRef.current.currentTheme !== theme) {
      landscapeRef.current.setTheme(theme);
    }
    try {
      localStorage.setItem('retroalpine-theme', theme);
    } catch {
      // Storage is optional; the default theme remains available.
    }
  }, [theme]);

  useEffect(() => {
    const sections = document.querySelectorAll('.stream-section[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(`${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`);
    };
    updateClock();
    const intervalId = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(intervalId);
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyFeedback(`> Endere\u00e7o "${email}" copiado para a \u00e1rea de transfer\u00eancia.`);
    } catch {
      setCopyFeedback(`> E-mail para contato: ${email}`);
    }
    window.setTimeout(() => setCopyFeedback(''), 4000);
  }

  return (
    <>

  
  <div className="wallpaper-stage" aria-hidden="true">
    <canvas id="alpine-canvas"></canvas>
    <canvas id="alpine-canvas-transition"></canvas>
  </div>

  
  <header className="os-taskbar" role="banner">
    <div className="os-taskbar__inner">
      <a href="#about" className="os-brand" aria-label="Início — RetroAlpine OS">
        <svg className="px-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="2" width="14" height="10" fill="#2b4c7e" />
          <rect x="2" y="3" width="12" height="8" fill="#87b5d9" />
          <polygon points="2,11 6,6 9,9 11,7 14,11" fill="#4f6d4a" />
          <polygon points="6,6 7,7 5,7" fill="#ffffff" />
          <rect x="5" y="12" width="6" height="2" fill="#808080" />
          <rect x="3" y="14" width="10" height="1" fill="#404040" />
        </svg>
        <span className="os-brand__title">RetroAlpine OS</span>
      </a>

      <nav className="os-nav" aria-label="Navegação principal">
        <a href="#about" className={`os-nav__btn ${activeSection === 'about' ? 'is-active' : ''}`} data-nav="about" aria-current={activeSection === 'about' ? 'true' : undefined}>
          <svg className="px-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="3" y="2" width="10" height="12" fill="#f4f1ea" />
            <rect x="3" y="2" width="10" height="2" fill="#234d8c" />
            <rect x="6" y="6" width="4" height="3" fill="#5c4033" />
            <rect x="5" y="10" width="6" height="3" fill="#3a5f8a" />
          </svg>
          <span>About Me</span>
        </a>

        <a href="#projects" className={`os-nav__btn ${activeSection === 'projects' ? 'is-active' : ''}`} data-nav="projects" aria-current={activeSection === 'projects' ? 'true' : undefined}>
          <svg className="px-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="1" y="4" width="6" height="2" fill="#d9a74a" />
            <rect x="1" y="5" width="14" height="9" fill="#e8be6b" />
            <rect x="2" y="6" width="12" height="7" fill="#f5d58e" />
          </svg>
          <span>Projects</span>
        </a>

        <a href="#contact" className={`os-nav__btn ${activeSection === 'contact' ? 'is-active' : ''}`} data-nav="contact" aria-current={activeSection === 'contact' ? 'true' : undefined}>
          <svg className="px-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="2" y="4" width="12" height="9" fill="#f4f1ea" />
            <polygon points="2,4 8,9 14,4" fill="#c9d6e3" />
            <rect x="2" y="4" width="12" height="1" fill="#404040" />
          </svg>
          <span>Contact</span>
        </a>
      </nav>

      <div className="os-controls">
        <div className="theme-switcher" role="group" aria-label="Selecionar iluminação da paisagem">
          <button type="button" className={`theme-btn ${theme === 'day' ? 'is-active' : ''}`} data-theme-value="day" aria-pressed={theme === 'day'} title="Dia nos Alpes" onClick={() => setTheme('day')}>
            <svg className="px-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
              <rect x="6" y="6" width="4" height="4" fill="#e6a82e" />
              <rect x="7" y="2" width="2" height="2" fill="#e6a82e" />
              <rect x="7" y="12" width="2" height="2" fill="#e6a82e" />
              <rect x="2" y="7" width="2" height="2" fill="#e6a82e" />
              <rect x="12" y="7" width="2" height="2" fill="#e6a82e" />
            </svg>
            <span className="theme-btn__label">Day</span>
          </button>

          <button type="button" className={`theme-btn ${theme === 'afternoon' ? 'is-active' : ''}`} data-theme-value="afternoon" aria-pressed={theme === 'afternoon'} title="Fim de tarde dourado" onClick={() => setTheme('afternoon')}>
            <svg className="px-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
              <rect x="5" y="7" width="6" height="3" fill="#d97736" />
              <rect x="2" y="10" width="12" height="1" fill="#8c583a" />
              <rect x="7" y="4" width="2" height="2" fill="#d97736" />
            </svg>
            <span className="theme-btn__label">Afternoon</span>
          </button>

          <button type="button" className={`theme-btn ${theme === 'night' ? 'is-active' : ''}`} data-theme-value="night" aria-pressed={theme === 'night'} title="Noite alpina" onClick={() => setTheme('night')}>
            <svg className="px-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
              <rect x="6" y="3" width="4" height="10" fill="#7aa2d6" />
              <rect x="8" y="4" width="4" height="8" fill="#1b263b" />
              <rect x="11" y="4" width="1" height="1" fill="#e6ecf5" />
              <rect x="4" y="11" width="1" height="1" fill="#e6ecf5" />
            </svg>
            <span className="theme-btn__label">Night</span>
          </button>
        </div>

        <div className="os-tray" aria-label="Relógio do sistema">
          <span className="os-tray__dot" aria-hidden="true"></span>
          <time id="os-clock" className="os-tray__clock">{clock}</time>
        </div>
      </div>
    </div>
  </header>

  
  <main className="desktop-stream">
    
    <section id="about" className="stream-section" aria-labelledby="about-heading">
      <article className="os-window os-window--profile">
        <div className="os-window__titlebar">
          <div className="os-window__title-group">
            <svg className="px-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
              <rect x="2" y="2" width="12" height="12" fill="#dcd8cc" />
              <rect x="4" y="4" width="8" height="5" fill="#234d8c" />
              <rect x="4" y="10" width="5" height="2" fill="#5e5a52" />
            </svg>
            <span className="os-window__title">C:\USERS\DAVI_COELHO_ALMEIDA\PROFILE.SYS — About Me</span>
          </div>
          <div className="os-window__controls" aria-hidden="true">
            <span className="win-glyph">_</span>
            <span className="win-glyph">□</span>
          </div>
        </div>

        <div className="os-window__body">
          <div className="profile-grid">
            <figure className="profile-photo-frame">
              <div className="profile-photo-screen">
                
                <svg viewBox="0 0 140 160" className="profile-portrait-svg" role="img" aria-label="Retrato fotográfico analógico de {profile.name} com montanhas ao fundo">
                  <defs>
                    <linearGradient id="filmSky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#87adc9" />
                      <stop offset="100%" stopColor="#d5dfdb" />
                    </linearGradient>
                  </defs>
                  <rect width="140" height="160" fill="url(#filmSky)" />
                  <polygon points="0,115 38,72 74,104 106,66 140,108 140,160 0,160" fill="#637b8c" />
                  <polygon points="38,72 47,83 31,84" fill="#edf2f5" />
                  <polygon points="106,66 116,79 97,80" fill="#edf2f5" />
                  <rect x="0" y="108" width="140" height="52" fill="#526b48" />
                  
                  <path d="M36,160 C38,128 50,118 70,118 C90,118 102,128 104,160 Z" fill="#2e3b47" />
                  <path d="M56,118 L70,134 L84,118 Z" fill="#d8cfc0" />
                  <rect x="63" y="101" width="14" height="19" rx="4" fill="#cfa484" />
                  <ellipse cx="70" cy="84" rx="18" ry="22" fill="#d9b091" />
                  <path d="M51,80 C50,61 60,54 71,54 C83,54 90,62 89,80 C86,70 80,66 70,66 C60,66 54,70 51,80 Z" fill="#3a2d25" />
                  
                  <rect x="56" y="80" width="11" height="7" rx="1" fill="none" stroke="#26221e" strokeWidth="1.6" />
                  <rect x="73" y="80" width="11" height="7" rx="1" fill="none" stroke="#26221e" strokeWidth="1.6" />
                  <line x1="67" y1="83" x2="73" y2="83" stroke="#26221e" strokeWidth="1.5" />
                </svg>
              </div>
              <figcaption className="profile-photo-caption">BERNESE_94.JPG • 35MM</figcaption>
            </figure>

            <div className="profile-info">
              <div className="profile-status-row">
                <span className="status-pill">
                  <span className="status-pill__led" aria-hidden="true"></span>
                  Sistema Online • Disponível para novos projetos
                </span>
                <span className="profile-meta-code">ID: DEV-042</span>
              </div>

              <h1 id="about-heading" className="profile-name">{profile.name}</h1>
              <p className="profile-role">Desenvolvedor Full-Stack</p>

              <p className="profile-bio">{profile.description}</p>

              <dl className="profile-specs">
                <div className="profile-specs__item">
                  <dt>Base</dt>
                  <dd>Brasil • Trabalho Remoto</dd>
                </div>
                <div className="profile-specs__item">
                  <dt>Foco</dt>
                  <dd>Aplica??es Web, UI &amp; Pixel Art</dd>
                </div>
                <div className="profile-specs__item">
                  <dt>Experiência</dt>
                  <dd>6+ anos em produção</dd>
                </div>
              </dl>
            </div>
          </div>

          <hr className="os-divider" />

          <div className="tech-section">
            <div className="tech-section__header">
              <h2 className="os-subhead">Tecnologias &amp; Ferramentas</h2>
              <span className="os-hint">8 módulos carregados</span>
            </div>

            <ul className="tech-grid">
              {technologies.map(({ icon, name, info, tone }) => (
                <li className="tech-chip" key={name}>
                  <span className="tech-chip__icon" aria-hidden="true">{icon}</span>
                  <span className="tech-chip__copy">
                    <span>{name}</span>
                    <small className={`tech-chip__info tech-chip__info--${tone}`}>{info}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <hr className="os-divider" />

          <section className="skill-metrics" aria-label="Competencias profissionais">
            <h2 className="os-subhead skill-metrics__heading">Habilidades</h2>
            {skills.map(({ label, percentage }) => (
              <div className="skill-metric" key={label}>
                <div className="skill-metric__label">
                  <span>{label}</span>
                  <strong>{percentage}%</strong>
                </div>
                <div className="skill-metric__track" role="progressbar" aria-label={label} aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
                  <span className="skill-metric__fill" style={{ width: `${percentage}%` }} />
                </div>
              </div>
            ))}
          </section>
        </div>
      </article>
    </section>

    
    <section id="projects" className="stream-section" aria-labelledby="projects-heading">
      <div className="section-header-bar os-window os-window--compact">
        <div className="os-window__titlebar">
          <div className="os-window__title-group">
            <svg className="px-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
              <rect x="1" y="4" width="6" height="2" fill="#d9a74a" />
              <rect x="1" y="5" width="14" height="9" fill="#e8be6b" />
            </svg>
            <span className="os-window__title">D:\PORTFOLIO\PROJECTS — Diretório de Aplicações</span>
          </div>
          <span className="os-window__meta">{projects.length} objetos</span>
        </div>
        <div className="section-header-bar__body">
          <h2 id="projects-heading" className="section-title">Projetos</h2>
          <p className="section-subtitle">
            Sistemas, ferramentas e aplicações construídas com foco em clareza técnica, baixo acoplamento e experiência de uso direta.
          </p>
        </div>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className={`os-window project-card project-card--${project.palette}`} key={project.name}>
            <div className="os-window__titlebar">
              <div className="os-window__title-group">
                <span aria-hidden="true">{project.icon}</span>
                <span className="os-window__title">{project.executable}</span>
              </div>
              <span className="os-window__meta">{project.status}</span>
            </div>

            <div className={`project-card__preview project-card__preview--${project.palette}`} role="img" aria-label={`Pr?via ilustrativa de ${project.name}`}>
              <div className="project-preview__window">
                <div className="project-preview__toolbar">{project.badge}</div>
                <div className="project-preview__content">
                  <span className="project-preview__icon" aria-hidden="true">{project.icon}</span>
                  <div>
                    <strong>{project.name}</strong>
                    <span>{project.status}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="project-card__body">
              <h3 className="project-card__title">{project.name}</h3>
              <p className="project-card__desc">{project.description}</p>
              <p className="project-card__details">{project.details}</p>
              <ul className="project-card__tags" aria-label="Tecnologias e recursos">
                {[...new Set([...project.technologies, ...project.tags])].map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>

    
    <section id="contact" className="stream-section" aria-labelledby="contact-heading">
      <article className="os-window os-window--contact">
        <div className="os-window__titlebar">
          <div className="os-window__title-group">
            <svg className="px-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
              <rect x="2" y="3" width="12" height="10" fill="#f4f1ea" />
              <polygon points="2,3 8,8 14,3" fill="#8aa8c7" />
            </svg>
            <span className="os-window__title">C:\COMM\NETMAIL.EXE — Contact</span>
          </div>
          <div className="os-window__controls" aria-hidden="true">
            <span className="win-glyph">_</span>
            <span className="win-glyph">□</span>
          </div>
        </div>

        <div className="os-window__body">
          <div className="contact-intro">
            <h2 id="contact-heading" className="section-title">Contact</h2>
            <p className="contact-intro__text">
              Quer conversar sobre desenvolvimento de software, arquitetura web ou trocar ideias sobre fotografia analógica e viagens? Escolha qualquer canal abaixo — respondo pessoalmente a todas as mensagens.
            </p>
          </div>

          <div className="contact-channels">
            <div className="contact-row">
              <div className="contact-row__info">
                <svg className="px-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
                  <rect x="2" y="4" width="12" height="8" fill="#f4f1ea" />
                  <polygon points="2,4 8,9 14,4" fill="#234d8c" />
                </svg>
                <div>
                  <span className="contact-row__label">E-mail</span>
                  <span className="contact-row__value">{contact.email}</span>
                </div>
              </div>
              <div className="contact-row__actions">
                <a href={`mailto:${contact.email}`} className="os-btn os-btn--primary">Enviar E-mail</a>
                <button type="button" className="os-btn" id="copy-email-btn" onClick={copyEmail} data-email={email}>
                  Copiar
                </button>
              </div>
            </div>
          </div>

          <p id="copy-feedback" className="contact-feedback" role="status" aria-live="polite">{copyFeedback}</p>

          <blockquote className="nostalgia-note">
            “Obrigado pela visita. Como nos bons tempos da web pessoal, este espaço foi feito para ser explorado sem pressa.”
          </blockquote>
        </div>
      </article>
    </section>
  </main>

  
  <footer className="os-footer" role="contentinfo">
    <div className="os-footer__inner">
      <span><strong>{profile.name}</strong> • 2026</span>
      <span className="os-footer__msg">Construído com código limpo e memórias de estradas alpinas.</span>
      <span className="os-footer__sys">RetroAlpine OS v98.4 • <span id="footer-theme-label">Mode: {theme[0].toUpperCase() + theme.slice(1)}</span></span>
    </div>
  </footer>

      </>
  );
}
