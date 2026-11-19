import { useEffect, useRef, useState } from 'react';
import FanalForestBackground from './components/background/FanalForestBackground.jsx';

const emailAddress = 'davinacasadodavi@gmail.com';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [copyState, setCopyState] = useState('idle');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formStatus, setFormStatus] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const layers = document.querySelectorAll('.forest-layer');
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollY = window.scrollY || 0;
    let frameId = null;

    function updateForestParallax() {
      frameId = null;
      if (prefersReducedMotion) return;

      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      layers.forEach((layer) => {
        const depth = Number.parseFloat(layer.getAttribute('data-depth')) || 0.03;
        const moveX = mouseX * depth * -38;
        const moveY = mouseY * depth * -26 - scrollY * depth * 0.42;
        layer.style.transform = `translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0)`;
      });

      if (Math.abs(targetMouseX - mouseX) > 0.001 || Math.abs(targetMouseY - mouseY) > 0.001) {
        scheduleParallax();
      }
    }

    function scheduleParallax() {
      if (frameId === null && !prefersReducedMotion) {
        frameId = window.requestAnimationFrame(updateForestParallax);
      }
    }

    function updateScrollState() {
      scrollY = window.scrollY || window.pageYOffset;
      setShowBackToTop(scrollY > 420);

      let currentId = 'about';
      document.querySelectorAll('main section[id]').forEach((section) => {
        if (scrollY >= section.offsetTop - 180) currentId = section.id;
      });
      setActiveSection(currentId);
    }

    function handleMouseMove(event) {
      targetMouseX = event.clientX / window.innerWidth - 0.5;
      targetMouseY = event.clientY / window.innerHeight - 0.5;
      scheduleParallax();
    }

    function handleScroll() {
      updateScrollState();
      scheduleParallax();
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    updateScrollState();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => {
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
  }, []);

  async function copyEmail() {
    let copied;

    try {
      await navigator.clipboard.writeText(emailAddress);
      copied = true;
    } catch {
      const temporaryInput = document.createElement('textarea');
      temporaryInput.value = emailAddress;
      temporaryInput.setAttribute('readonly', '');
      temporaryInput.style.position = 'fixed';
      temporaryInput.style.opacity = '0';
      document.body.appendChild(temporaryInput);
      temporaryInput.select();

      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        document.body.removeChild(temporaryInput);
      }
    }

    setCopyState(copied ? 'copied' : 'select');
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      copyTimerRef.current = null;
    }, 2400);
  }

  function submitContactForm(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const subject = String(formData.get('subject') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const errors = {};

    if (name.length < 2) errors.name = 'Informe seu nome completo (mín. 2 caracteres).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Informe um endereço de e-mail válido.';
    if (subject.length < 3) errors.subject = 'Informe o assunto da mensagem.';
    if (message.length < 15) errors.message = 'Escreva uma mensagem com pelo menos 15 caracteres.';

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setFormStatus({ type: 'error' });
      return;
    }

    const encodedSubject = encodeURIComponent(`[Fanal Portfolio] ${subject}`);
    const encodedBody = encodeURIComponent(`Nome: ${name}\nE-mail de retorno: ${email}\n\nMensagem:\n${message}`);
    const mailtoUrl = `mailto:${emailAddress}?subject=${encodedSubject}&body=${encodedBody}`;
    setFormStatus({ type: 'success', mailtoUrl });
    window.location.href = mailtoUrl;
  }

  return (
    <div className="relative min-h-screen text-graphite selection:bg-forest selection:text-paper">
      <FanalForestBackground />

  <div className="editorial-grid-overlay" aria-hidden="true"></div>
  <div className="film-grain" aria-hidden="true"></div>

  
  <aside className="hidden xl:flex fixed left-5 bottom-6 z-20 flex-col gap-2 pointer-events-none select-none" aria-hidden="true">
    <div className="paper-cutout-translucent px-2.5 py-1.5 shadow-retro-sm text-[11px] font-mono text-forest">
      <div className="text-earth mt-0.5">HUMIDITY: 94% — DENSE MIST</div>
    </div>
  </aside>

  
  <header className="sticky top-0 z-40 w-full px-3 sm:px-6 pt-2">
    <nav aria-label="Navegação Principal" className="max-w-6xl mx-auto paper-cutout shadow-retro px-3.5 py-2 flex items-center justify-between">
      
      <a href="#about" className="group flex items-center gap-3 focus-visible:outline-forest">
        
        <span className="w-8 h-8 bg-forest text-paper flex items-center justify-center border border-bark shrink-0 group-hover:bg-foliage transition-colors">
          <svg width="18" height="18" viewBox="0 0 12 12" className="pixel-art" aria-hidden="true">
            <rect x="4" y="1" width="4" height="1" fill="#E9E7DE" />
            <rect x="2" y="2" width="8" height="2" fill="#D1D0C7" />
            <rect x="1" y="4" width="10" height="2" fill="#E9E7DE" />
            <rect x="5" y="6" width="2" height="3" fill="#96968C" />
            <rect x="4" y="9" width="4" height="1" fill="#96968C" />
            <rect x="2" y="10" width="8" height="1" fill="#626A55" />
          </svg>
        </span>
        <div className="flex flex-col">
          <span className="font-mono text-xs sm:text-sm font-semibold tracking-tight text-forest mt-1">
            DAVI COELHO ALMEIDA <span className="text-olive font-normal">// PORTIFÓLIO</span>
          </span>
        </div>
      </a>

      
      <ul className="hidden md:flex items-center gap-2 font-mono text-xs">
        <li>
          <a href="#about" data-nav-link="about" aria-current={activeSection === 'about' ? 'location' : undefined} className={`nav-item flex items-center gap-2 px-3 py-1.5 border transition-colors ${activeSection === 'about' ? 'border-forest bg-forest text-paper' : 'border-transparent text-graphite hover:border-bark hover:bg-mist/70'}`}>
            <span className={`w-1.5 h-1.5 inline-block ${activeSection === 'about' ? 'bg-paper' : 'bg-olive'}`}></span>
            <span>01. SOBRE MIM</span>
          </a>
        </li>
        <li>
          <a href="#projects" data-nav-link="projects" aria-current={activeSection === 'projects' ? 'location' : undefined} className={`nav-item flex items-center gap-2 px-3 py-1.5 border transition-colors ${activeSection === 'projects' ? 'border-forest bg-forest text-paper' : 'border-transparent text-graphite hover:border-bark hover:bg-mist/70'}`}>
            <span className={`w-1.5 h-1.5 inline-block ${activeSection === 'projects' ? 'bg-paper' : 'bg-olive'}`}></span>
            <span>02. PROJETOS</span>
          </a>
        </li>
        <li>
          <a href="#contact" data-nav-link="contact" aria-current={activeSection === 'contact' ? 'location' : undefined} className={`nav-item flex items-center gap-2 px-3 py-1.5 border transition-colors ${activeSection === 'contact' ? 'border-forest bg-forest text-paper' : 'border-transparent text-graphite hover:border-bark hover:bg-mist/70'}`}>
            <span className={`w-1.5 h-1.5 inline-block ${activeSection === 'contact' ? 'bg-paper' : 'bg-earth'}`}></span>
            <span>03. CONTATO</span>
          </a>
        </li>
      </ul>

      
      <div className="flex items-center gap-2">
        <button id="mobile-menu-btn" type="button" aria-expanded={mobileMenuOpen} aria-controls="mobile-menu" aria-label="Abrir menu de navegação" className="md:hidden p-2 border border-forest bg-mist text-forest hover:bg-forest hover:text-paper transition-colors font-mono text-xs" onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}>
          {mobileMenuOpen ? '[CLOSE]' : '[MENU]'}
        </button>
      </div>
    </nav>

    
    <div id="mobile-menu" className={`${mobileMenuOpen ? '' : 'hidden'} md:hidden max-w-6xl mx-auto mt-1.5 paper-cutout shadow-retro p-3`}>
      <ul className="flex flex-col gap-1.5 font-mono text-xs">
        <li>
          <a href="#about" data-nav-link="about" className="mobile-nav-link block px-3 py-2.5 border border-forest bg-forest text-paper" onClick={() => setMobileMenuOpen(false)}>
            01. SOBRE MIM — DIÁRIO DE CAMPO
          </a>
        </li>
        <li>
          <a href="#projects" data-nav-link="projects" className="mobile-nav-link block px-3 py-2.5 border border-bark/40 bg-paper text-graphite hover:bg-mist" onClick={() => setMobileMenuOpen(false)}>
            02. PROJETOS — ARQUIVO DE SISTEMAS
          </a>
        </li>
        <li>
          <a href="#contact" data-nav-link="contact" className="mobile-nav-link block px-3 py-2.5 border border-bark/40 bg-paper text-graphite hover:bg-mist" onClick={() => setMobileMenuOpen(false)}>
            03. CONTATO — TRANSMISSÃO DIRETA
          </a>
        </li>
      </ul>
    </div>
  </header>

  
  <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-12 space-y-12 sm:space-y-16">

    
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-20">
      
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 reveal-on-scroll">
        <div className="inline-flex items-center gap-2 paper-cutout px-2.5 py-0.5 shadow-retro-sm font-mono text-[11px] text-forest">
          <span className="bg-forest text-paper px-1.5 py-0.5">SEC.01</span>
          <span>IDENTIDADE &amp; ARQUITETURA</span>
        </div>
      </div>

      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">

        
        <div className="lg:col-span-4 relative reveal-on-scroll max-w-[290px] sm:max-w-[310px] lg:max-w-none mx-auto w-full">
          
          <div className="archival-tape -top-2.5 left-1/2 -translate-x-1/2 -rotate-2" aria-hidden="true"></div>

          <figure className="printed-photo-frame -rotate-1 hover:rotate-0 transition-transform duration-300 relative">
            
            <div className="relative w-full aspect-[4/5] max-h-[340px] overflow-hidden border border-bark bg-moss">
              
              <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full object-cover" role="img" aria-label="Retrato documental em tons frios e neblina de Davi Coelho Almeida">
                <defs>
                  <linearGradient id="portraitSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D1D0C7" />
                    <stop offset="55%" stopColor="#96968C" />
                    <stop offset="100%" stopColor="#41483B" />
                  </linearGradient>
                  <linearGradient id="coatGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#292D29" />
                    <stop offset="60%" stopColor="#242C24" />
                    <stop offset="100%" stopColor="#39372E" />
                  </linearGradient>
                  <radialGradient id="mistHalo" cx="50%" cy="38%" r="48%">
                    <stop offset="0%" stopColor="#E9E7DE" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#D1D0C7" stopOpacity="0" />
                  </radialGradient>
                </defs>

                
                <rect width="400" height="500" fill="url(#portraitSky)" />
                <rect width="400" height="500" fill="url(#mistHalo)" />

                
                <path d="M-20,175 C55,165 110,190 155,220 C115,205 60,190 -20,205 Z" fill="#626A55" opacity="0.55" />
                <path d="M265,140 C315,120 365,125 420,115 L420,132 C368,140 318,136 268,154 Z" fill="#626A55" opacity="0.5" />
                <ellipse cx="325" cy="115" rx="68" ry="26" fill="#41483B" opacity="0.5" />

                
                <path d="M55,500 C65,405 102,358 158,342 L242,342 C298,358 335,405 345,500 Z" fill="url(#coatGrad)" />
                <path d="M152,342 L182,395 L200,375 L218,395 L248,342 L232,330 L200,352 L168,330 Z" fill="#39372E" />
                <line x1="200" y1="375" x2="200" y2="500" stroke="#41483B" strokeWidth="2" />
                <path d="M128,356 L245,500" stroke="#554B3D" strokeWidth="14" />
                <path d="M128,356 L245,500" stroke="#96968C" strokeWidth="1.5" strokeDasharray="4 4" />

                
                <rect x="182" y="294" width="36" height="46" rx="8" fill="#B5AFA4" />
                <path d="M154,230 C154,182 246,182 246,230 C246,276 226,306 200,306 C174,306 154,276 154,230 Z" fill="#C7C1B6" />
                <path d="M150,224 C148,172 178,154 204,156 C234,158 252,180 248,224 C242,202 226,192 200,192 C174,192 158,202 150,224 Z" fill="#292D29" />
                <rect x="166" y="226" width="27" height="16" rx="2" fill="none" stroke="#292D29" strokeWidth="2.2" />
                <rect x="207" y="226" width="27" height="16" rx="2" fill="none" stroke="#292D29" strokeWidth="2.2" />
                <line x1="193" y1="233" x2="207" y2="233" stroke="#292D29" strokeWidth="2" />
                <circle cx="180" cy="234" r="2.2" fill="#242C24" />
                <circle cx="220" cy="234" r="2.2" fill="#242C24" />
                <path d="M191,274 Q200,278 209,274" stroke="#554B3D" strokeWidth="2.2" fill="none" strokeLinecap="round" />

                <rect x="0" y="390" width="400" height="110" fill="url(#portraitSky)" opacity="0.28" />
                <text x="268" y="482" fontFamily="'IBM Plex Mono', monospace" fontSize="11" fill="#D1D0C7" opacity="0.85">
                  '26 11 19
                </text>
              </svg>

              
              <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-paper/80 pointer-events-none"></div>
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-paper/80 pointer-events-none"></div>
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-paper/80 pointer-events-none"></div>
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-paper/80 pointer-events-none"></div>
            </div>

            
            <figcaption className="mt-2 flex items-center justify-between font-mono text-[10px] text-bark">
              <div>
                <span className="font-semibold text-forest">FIG.00 // RETRATO DE CAMPO</span>
                <span className="block text-[9px] text-earth">ILHA DA MADEIRA — EXPEDIÇÃO DIGITAL</span>
              </div>
              <svg width="20" height="20" viewBox="0 0 16 16" className="pixel-art shrink-0" aria-hidden="true">
                <rect x="5" y="1" width="6" height="2" fill="#354735" />
                <rect x="3" y="3" width="10" height="2" fill="#41483B" />
                <rect x="2" y="5" width="12" height="3" fill="#354735" />
                <rect x="7" y="8" width="2" height="5" fill="#39372E" />
                <rect x="5" y="13" width="6" height="1" fill="#242C24" />
              </svg>
            </figcaption>
          </figure>

          
          <div className="mt-2.5 sm:-mt-3 sm:ml-4 paper-cutout p-2.5 shadow-retro rotate-1 relative z-10">
            <div className="flex items-center justify-between border-b border-bark/30 pb-1 mb-1 font-mono text-[9px] text-earth">
              <span>SPECIMEN_NOTE.TXT</span>
              <span>[REV 4.2]</span>
            </div>
            <p className="font-mono text-[11px] text-forest leading-snug">
              “Código bem estruturado cresce como a laurissilva: raízes profundas e clareza na névoa.”
            </p>
          </div>
        </div>

        
        <div className="lg:col-span-8 space-y-4 reveal-on-scroll">
          
          <article className="paper-cutout p-4 sm:p-6 shadow-collage relative">
            
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bark/30 pb-2 mb-3.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-earth">
                ENGENHEIRO DE SOFTWARE &amp; ARQUITETO DE INTERFACES
              </span>
              <span className="font-mono text-[10px] bg-mist px-2 py-0.5 border border-bark/40 text-forest">
                MINAS GERAIS / BRASIL
              </span>
            </div>

            <h1 id="about-heading" className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-forest leading-[1.06] tracking-tight mb-3">
              Davi Coelho Almeida — construindo software com rigor técnico e <span className="italic text-foliage">sensibilidade orgânica.</span>
            </h1>

            <p className="text-graphite text-xs sm:text-sm leading-relaxed mb-4">
              Engenheiro de software front-end e arquiteto de interfaces, transformando problemas complexos em sistemas rápidos, acessíveis e memoráveis. Uno engenharia resiliente e visualização de dados.
            </p>

            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 pt-3 border-t border-bark/30">
              <div className="bg-mist/60 border border-bark/30 p-2.5">
                <div className="font-mono text-[10px] text-earth uppercase mb-0.5">[01] ESPECIALIDADES</div>
                <p className="text-xs text-forest font-medium leading-snug">
                  Arquitetura Frontend, Design Systems, Visualização de Dados, Real-Time &amp; Web Performance.
                </p>
              </div>
              <div className="bg-mist/60 border border-bark/30 p-2.5">
                <div className="font-mono text-[10px] text-earth uppercase mb-0.5">[02] ABORDAGEM</div>
                <p className="text-xs text-forest font-medium leading-snug">
                  Código tipado e testável, acessibilidade nativa (WCAG), zero excessos gratuitos e clareza visual.
                </p>
              </div>
            </div>

            
            <div className="flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-retro bg-forest text-paper hover:bg-foliage">
                <svg width="13" height="13" viewBox="0 0 12 12" className="pixel-art" aria-hidden="true">
                  <rect x="5" y="1" width="2" height="7" fill="currentColor" />
                  <rect x="3" y="6" width="2" height="2" fill="currentColor" />
                  <rect x="7" y="6" width="2" height="2" fill="currentColor" />
                  <rect x="5" y="8" width="2" height="2" fill="currentColor" />
                </svg>
                <span>EXPLORAR PROJETOS</span>
              </a>

              <a href="#contact" className="btn-retro bg-paper text-forest hover:bg-mist">
                <svg width="13" height="13" viewBox="0 0 12 12" className="pixel-art" aria-hidden="true">
                  <rect x="1" y="2" width="10" height="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="2" y="3" width="2" height="2" fill="currentColor" />
                  <rect x="8" y="3" width="2" height="2" fill="currentColor" />
                  <rect x="4" y="5" width="4" height="2" fill="currentColor" />
                </svg>
                <span>Entrar em contato</span>
              </a>
            </div>
          </article>

          
          <div className="paper-cutout-translucent p-3.5 sm:p-4 shadow-retro">
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="font-mono text-[11px] uppercase tracking-wider text-forest font-semibold flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-forest"></span>
                <span>STACK TECNOLÓGICA</span>
              </h2>
              <span className="font-mono text-[10px] text-earth">6 MODULES</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              
              <div className="bg-paper border border-bark/60 px-2.5 py-2 hover:border-forest transition-colors flex items-center justify-between gap-2">
                <div>
                  <div className="font-sans text-xs font-semibold text-forest">TypeScript</div>
                  <div className="font-mono text-[9px] text-olive">Strict / AST / SDKs</div>
                </div>
                <svg width="12" height="12" viewBox="0 0 12 12" className="pixel-art text-forest shrink-0" aria-hidden="true">
                  <rect x="2" y="2" width="8" height="2" fill="currentColor" />
                  <rect x="5" y="4" width="2" height="6" fill="currentColor" />
                </svg>
              </div>

              
              <div className="bg-paper border border-bark/60 px-2.5 py-2 hover:border-forest transition-colors flex items-center justify-between gap-2">
                <div>
                  <div className="font-sans text-xs font-semibold text-forest">React &amp; Next.js</div>
                  <div className="font-mono text-[9px] text-olive">SSR / State / Perf</div>
                </div>
                <svg width="12" height="12" viewBox="0 0 12 12" className="pixel-art text-foliage shrink-0" aria-hidden="true">
                  <rect x="4" y="1" width="4" height="2" fill="currentColor" />
                  <rect x="2" y="3" width="8" height="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="5" y="5" width="2" height="2" fill="currentColor" />
                </svg>
              </div>

              
              <div className="bg-paper border border-bark/60 px-2.5 py-2 hover:border-forest transition-colors flex items-center justify-between gap-2">
                <div>
                  <div className="font-sans text-xs font-semibold text-forest">Node.js &amp; Rust</div>
                  <div className="font-mono text-[9px] text-olive">APIs / CLI / Workers</div>
                </div>
                <svg width="12" height="12" viewBox="0 0 12 12" className="pixel-art text-bark shrink-0" aria-hidden="true">
                  <rect x="2" y="2" width="3" height="3" fill="currentColor" />
                  <rect x="7" y="2" width="3" height="3" fill="currentColor" />
                  <rect x="4" y="7" width="4" height="3" fill="currentColor" />
                </svg>
              </div>

              
              <div className="bg-paper border border-bark/60 px-2.5 py-2 hover:border-forest transition-colors flex items-center justify-between gap-2">
                <div>
                  <div className="font-sans text-xs font-semibold text-forest">Canvas &amp; WebGL</div>
                  <div className="font-mono text-[9px] text-olive">Shaders / D3 / SVG</div>
                </div>
                <svg width="12" height="12" viewBox="0 0 12 12" className="pixel-art text-forest shrink-0" aria-hidden="true">
                  <rect x="1" y="3" width="10" height="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="3" y="5" width="2" height="2" fill="currentColor" />
                  <rect x="7" y="5" width="2" height="2" fill="currentColor" />
                </svg>
              </div>

              
              <div className="bg-paper border border-bark/60 px-2.5 py-2 hover:border-forest transition-colors flex items-center justify-between gap-2">
                <div>
                  <div className="font-sans text-xs font-semibold text-forest">PostgreSQL</div>
                  <div className="font-mono text-[9px] text-olive">Modeling / Redis</div>
                </div>
                <svg width="12" height="12" viewBox="0 0 12 12" className="pixel-art text-earth shrink-0" aria-hidden="true">
                  <rect x="2" y="2" width="8" height="2" fill="currentColor" />
                  <rect x="2" y="5" width="8" height="2" fill="currentColor" />
                  <rect x="2" y="8" width="8" height="2" fill="currentColor" />
                </svg>
              </div>

              
              <div className="bg-paper border border-bark/60 px-2.5 py-2 hover:border-forest transition-colors flex items-center justify-between gap-2">
                <div>
                  <div className="font-sans text-xs font-semibold text-forest">Design Systems</div>
                  <div className="font-mono text-[9px] text-olive">Tokens / WCAG / UI</div>
                </div>
                <svg width="12" height="12" viewBox="0 0 12 12" className="pixel-art text-foliage shrink-0" aria-hidden="true">
                  <rect x="2" y="2" width="4" height="4" fill="currentColor" />
                  <rect x="6" y="6" width="4" height="4" fill="currentColor" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-20">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6 reveal-on-scroll">
        <div>
          <div className="inline-flex items-center gap-2 paper-cutout px-2.5 py-0.5 shadow-retro-sm font-mono text-[11px] text-forest mb-2">
            <span className="bg-forest text-paper px-1.5 py-0.5">SEC.02</span>
            <span>PROJETOS SELECIONADOS</span>
          </div>
          <h2 id="projects-heading" className="ml-2 font-serif text-3xl sm:text-4xl text-forest bg-paper/85 inline-block px-3.5 py-1 border border-bark shadow-retro-sm">
            Obras &amp; Sistemas <span className="italic text-foliage">Catalogados</span>
          </h2>
        </div>
        <p className="paper-cutout-translucent px-3 py-2 font-mono text-[11px] text-forest max-w-md border border-bark/70">
          Recortes de engenharia de dados, visualização ambiental e interfaces editoriais.
        </p>
      </div>

      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">

        
        <article className="lg:col-span-7 paper-cutout p-4 sm:p-5 shadow-collage project-collage-card -rotate-[0.35deg] reveal-on-scroll">
          <div className="archival-tape -top-2.5 left-8 rotate-2" aria-hidden="true"></div>

          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-3 border-b border-bark/30 font-mono text-[11px]">
            <span className="font-semibold text-forest">FIG. 01 // DESTAQUE PRINCIPAL</span>
            <span className="text-earth">2026 • TELEMETRY &amp; GIS</span>
          </div>

          
          <div className="relative border border-bark bg-forest overflow-hidden mb-3.5">
            <svg viewBox="0 0 640 245" className="w-full h-auto block project-preview-art transition-all duration-300" role="img" aria-label="Interface do sistema Laurissilva Atlas — Monitoramento Microclimático">
              <rect width="640" height="245" fill="#242C24" />
              <g fill="none" stroke="#41483B" strokeWidth="1.5">
                <path d="M-20,195 Q140,135 290,175 T660,130" />
                <path d="M-20,155 Q160,95 310,135 T660,90" />
                <path d="M-20,115 Q180,55 330,95 T660,50" stroke="#626A55" />
              </g>
              <rect x="20" y="18" width="215" height="114" fill="#E9E7DE" stroke="#292D29" strokeWidth="2" />
              <rect x="20" y="18" width="215" height="20" fill="#354735" />
              <text x="30" y="32" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#E9E7DE">SENSOR_NODE // FANAL_04</text>
              <text x="30" y="54" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#242C24">TEMP: 11.4°C  [STABLE]</text>
              <text x="30" y="72" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#242C24">DEW POINT: 10.9°C</text>
              <text x="30" y="90" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#554B3D">CANOPY LUX: 340 lm</text>
              <rect x="30" y="102" width="190" height="16" fill="#D1D0C7" stroke="#39372E" />
              <rect x="32" y="104" width="134" height="12" fill="#626A55" />

              <rect x="255" y="28" width="365" height="194" fill="#D1D0C7" stroke="#292D29" strokeWidth="2" />
              <rect x="255" y="28" width="365" height="22" fill="#39372E" />
              <text x="267" y="43" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#E9E7DE">FOG_DENSITY_TIMELINE.DAT</text>
              <path d="M272,190 L272,140 L320,122 L365,134 L415,86 L460,98 L508,68 L555,82 L604,58 L604,190 Z" fill="#626A55" opacity="0.65" />
              <polyline points="272,140 320,122 365,134 415,86 460,98 508,68 555,82 604,58" fill="none" stroke="#242C24" strokeWidth="2.5" />
              <line x1="272" y1="190" x2="604" y2="190" stroke="#292D29" strokeWidth="1.5" />
              <text x="272" y="208" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#292D29">06:00 UTC        12:00 UTC        18:00 UTC</text>
            </svg>
            <span className="absolute bottom-2 left-2 bg-paper/95 border border-bark px-2 py-0.5 font-mono text-[9px] text-forest">
              LAT 32.809° // LIVE STREAM ENGINE
            </span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl text-forest mb-1.5">
            Laurissilva Atlas — Telemetria Microclimática
          </h3>
          <p className="text-xs sm:text-sm text-graphite leading-relaxed mb-3">
            Visualização geoespacial e séries temporais para estações meteorológicas em florestas de altitude, processando umidade e densidade de neblina em tempo real via SVG/WebGL.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-bark/30 font-mono text-[11px]">
            <div className="flex flex-wrap gap-1.5">
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">TypeScript</span>
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">React</span>
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">D3.js</span>
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">Rust WASM</span>
            </div>
            <div className="flex items-center gap-2">
              <a href="https://github.com/henriquevale-dev/laurissilva-atlas" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 border border-forest bg-paper text-forest hover:bg-forest hover:text-paper transition-colors shadow-retro-sm">
                GITHUB ↗
              </a>
              <a href="https://laurissilva-atlas.henriquevale.dev" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 border border-forest bg-forest text-paper hover:bg-foliage transition-colors shadow-retro-sm">
                DEMO ↗
              </a>
            </div>
          </div>
        </article>

        
        <article className="lg:col-span-5 lg:mt-6 paper-cutout p-4 sm:p-5 shadow-collage project-collage-card rotate-[0.5deg] reveal-on-scroll">
          <div className="archival-tape -top-2.5 right-6 -rotate-3" aria-hidden="true"></div>

          <div className="flex items-center justify-between pb-2 mb-3 border-b border-bark/30 font-mono text-[11px]">
            <span className="font-semibold text-forest">FIG. 02 // EDITORIAL ENGINE</span>
            <span className="text-earth">2025</span>
          </div>

          <div className="relative border border-bark bg-mist overflow-hidden mb-3.5">
            <svg viewBox="0 0 480 200" className="w-full h-auto block project-preview-art transition-all duration-300" role="img" aria-label="Interface do editor Folha & Grão — Publicação Independente Markdown">
              <rect width="480" height="200" fill="#D1D0C7" />
              <rect x="16" y="14" width="208" height="172" fill="#E9E7DE" stroke="#39372E" strokeWidth="1.5" />
              <text x="28" y="34" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#554B3D"># ZINE_ISSUE_09.MD</text>
              <line x1="28" y1="42" x2="210" y2="42" stroke="#96968C" />
              <rect x="28" y="52" width="150" height="7" fill="#41483B" />
              <rect x="28" y="65" width="175" height="5" fill="#96968C" />
              <rect x="28" y="75" width="155" height="5" fill="#96968C" />
              <rect x="28" y="90" width="180" height="82" fill="#354735" stroke="#242C24" />
              <circle cx="118" cy="126" r="20" fill="#D1D0C7" opacity="0.6" />
              <path d="M28,172 L92,126 L142,152 L178,120 L208,172 Z" fill="#242C24" />

              <rect x="242" y="22" width="222" height="164" fill="#E9E7DE" stroke="#242C24" strokeWidth="2" />
              <text x="258" y="54" fontFamily="'Instrument Serif', Georgia, serif" fontSize="25" fill="#242C24">Cadernos de</text>
              <text x="258" y="78" fontFamily="'Instrument Serif', Georgia, serif" fontSize="25" fontStyle="italic" fill="#354735">Névoa &amp; Papel</text>
              <rect x="258" y="90" width="188" height="3" fill="#554B3D" />
              <rect x="258" y="102" width="180" height="4" fill="#41483B" opacity="0.7" />
              <rect x="258" y="111" width="168" height="4" fill="#41483B" opacity="0.7" />
              <rect x="258" y="126" width="86" height="48" fill="#626A55" />
              <rect x="354" y="126" width="92" height="48" fill="#39372E" />
            </svg>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl text-forest mb-1.5">
            Folha &amp; Grão — Zine Engine
          </h3>
          <p className="text-xs sm:text-sm text-graphite leading-relaxed mb-3">
            Diagramação algorítmica que converte Markdown em publicações digitais e PDFs para risografia com grids áureos e dithering analógico.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-bark/30 font-mono text-[11px]">
            <div className="flex flex-wrap gap-1.5">
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">Next.js</span>
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">Canvas</span>
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">Paged.js</span>
            </div>
            <div className="flex items-center gap-2">
              <a href="https://github.com/henriquevale-dev/folha-e-grao" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 border border-forest bg-paper text-forest hover:bg-forest hover:text-paper transition-colors shadow-retro-sm">
                GITHUB ↗
              </a>
              <a href="https://folha-grao.henriquevale.dev" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 border border-forest bg-forest text-paper hover:bg-foliage transition-colors shadow-retro-sm">
                DEMO ↗
              </a>
            </div>
          </div>
        </article>

        
        <article className="lg:col-span-5 paper-cutout p-4 sm:p-5 shadow-collage project-collage-card rotate-[0.4deg] reveal-on-scroll">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-bark/30 font-mono text-[11px]">
            <span className="font-semibold text-forest">FIG. 03 // AUDIO &amp; DSP</span>
            <span className="text-earth">2025</span>
          </div>

          <div className="relative border border-bark bg-bark overflow-hidden mb-3.5">
            <svg viewBox="0 0 480 190" className="w-full h-auto block project-preview-art transition-all duration-300" role="img" aria-label="Interface do sintetizador granular EcoBotânica DSP">
              <rect width="480" height="190" fill="#39372E" />
              <rect x="14" y="14" width="452" height="162" fill="#292D29" stroke="#96968C" strokeWidth="1.5" />
              <rect x="28" y="26" width="280" height="96" fill="#242C24" stroke="#626A55" strokeWidth="1.5" />
              <path d="M36,74 Q64,30 92,74 T148,74 T204,74 T260,74 T300,74" fill="none" stroke="#D1D0C7" strokeWidth="2" />
              <path d="M36,74 Q78,112 120,74 T204,74 T288,74" fill="none" stroke="#626A55" strokeWidth="1.5" />
              <text x="38" y="42" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fill="#96968C">GRAIN_CLOUD // 48kHz</text>

              <g transform="translate(324, 26)">
                <rect x="0" y="0" width="126" height="42" fill="#E9E7DE" />
                <text x="10" y="16" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fill="#242C24">DENSITY: 78%</text>
                <rect x="10" y="24" width="104" height="6" fill="#96968C" />
                <rect x="10" y="24" width="80" height="6" fill="#354735" />

                <rect x="0" y="52" width="126" height="44" fill="#41483B" />
                <text x="20" y="78" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#E9E7DE">[REC FIELD]</text>
              </g>

              <rect x="28" y="132" width="422" height="32" fill="#E9E7DE" />
              <text x="40" y="152" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#242C24">SAMPLE: VENTO_LAURISSILVA_03.WAV [02:14]</text>
            </svg>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl text-forest mb-1.5">
            EcoBotânica — Sintetizador Granular
          </h3>
          <p className="text-xs sm:text-sm text-graphite leading-relaxed mb-3">
            Instrumento WebAudio que sintetiza gravações de campo (chuva e vento em folhagens) em paisagens sonoras generativas de baixa latência.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-bark/30 font-mono text-[11px]">
            <div className="flex flex-wrap gap-1.5">
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">WebAudio</span>
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">TypeScript</span>
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">Worklet</span>
            </div>
            <div className="flex items-center gap-2">
              <a href="https://github.com/henriquevale-dev/ecobotanica-dsp" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 border border-forest bg-paper text-forest hover:bg-forest hover:text-paper transition-colors shadow-retro-sm">
                GITHUB ↗
              </a>
              <a href="https://ecobotanica.henriquevale.dev" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 border border-forest bg-forest text-paper hover:bg-foliage transition-colors shadow-retro-sm">
                DEMO ↗
              </a>
            </div>
          </div>
        </article>

        
        <article className="lg:col-span-7 lg:mt-3 paper-cutout p-4 sm:p-5 shadow-collage project-collage-card -rotate-[0.4deg] reveal-on-scroll">
          <div className="archival-tape -top-2.5 left-1/2 -translate-x-1/2 rotate-1" aria-hidden="true"></div>

          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-3 border-b border-bark/30 font-mono text-[11px]">
            <span className="font-semibold text-forest">FIG. 04 // DESIGN SYSTEM &amp; COMPONENT KIT</span>
            <span className="text-earth">2024–2026 • OPEN SOURCE</span>
          </div>

          <div className="relative border border-bark bg-paper overflow-hidden mb-3.5">
            <svg viewBox="0 0 640 225" className="w-full h-auto block project-preview-art transition-all duration-300" role="img" aria-label="Documentação e componentes do Herbário UI Design System">
              <rect width="640" height="225" fill="#E9E7DE" />
              <line x1="210" y1="0" x2="210" y2="225" stroke="#96968C" strokeDasharray="4 4" />
              <line x1="430" y1="0" x2="430" y2="225" stroke="#96968C" strokeDasharray="4 4" />

              <text x="22" y="26" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="bold" fill="#242C24">01. TOKENS</text>
              <rect x="22" y="36" width="166" height="28" fill="#242C24" />
              <text x="32" y="54" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fill="#E9E7DE">--forest: #242C24</text>
              <rect x="22" y="70" width="166" height="28" fill="#41483B" />
              <text x="32" y="88" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fill="#E9E7DE">--moss: #41483B</text>
              <rect x="22" y="104" width="166" height="28" fill="#626A55" />
              <text x="32" y="122" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fill="#E9E7DE">--olive: #626A55</text>
              <rect x="22" y="138" width="166" height="28" fill="#554B3D" />
              <text x="32" y="156" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fill="#E9E7DE">--earth: #554B3D</text>
              <rect x="22" y="172" width="166" height="28" fill="#D1D0C7" stroke="#39372E" />
              <text x="32" y="190" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fill="#242C24">--mist: #D1D0C7</text>

              <text x="230" y="26" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="bold" fill="#242C24">02. PRIMITIVES</text>
              <rect x="230" y="38" width="180" height="32" fill="#242C24" />
              <text x="255" y="58" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#E9E7DE">[PRIMARY ACTION]</text>
              <rect x="230" y="80" width="180" height="32" fill="#E9E7DE" stroke="#242C24" strokeWidth="2" />
              <text x="252" y="100" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#242C24">[SECONDARY STATE]</text>
              <rect x="230" y="126" width="180" height="74" fill="#D1D0C7" stroke="#39372E" />
              <text x="240" y="144" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fill="#554B3D">FIELD_INPUT // VALIDATED</text>
              <rect x="240" y="154" width="160" height="26" fill="#E9E7DE" stroke="#242C24" />
              <text x="248" y="171" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#242C24">fanal_specimen_01</text>

              <text x="450" y="26" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="bold" fill="#242C24">03. A11Y AUDIT</text>
              <text x="450" y="62" fontFamily="'Instrument Serif', Georgia, serif" fontSize="28" fill="#242C24">Aa Bb Cc</text>
              <text x="450" y="82" fontFamily="'Inter', sans-serif" fontSize="11" fill="#41483B">WCAG AAA Contrast 11.4:1</text>
              <rect x="450" y="98" width="164" height="102" fill="#354735" />
              <text x="462" y="122" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#E9E7DE">✓ KEYBOARD NAV</text>
              <text x="462" y="144" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#E9E7DE">✓ ARIA PATTERNS</text>
              <text x="462" y="166" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#E9E7DE">✓ ZERO RUNTIME CSS</text>
              <text x="462" y="188" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#D1D0C7">v3.4.0 RELEASED</text>
            </svg>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl text-forest mb-1.5">
            Herbário UI — Biblioteca de Componentes Editoriais
          </h3>
          <p className="text-xs sm:text-sm text-graphite leading-relaxed mb-3">
            Sistema de design open-source inspirado em catálogos botânicos e terminais clássicos, com 32 primitivos acessíveis e tokens semânticos.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-bark/30 font-mono text-[11px]">
            <div className="flex flex-wrap gap-1.5">
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">TypeScript</span>
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">React Aria</span>
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">CSS Tokens</span>
              <span className="px-1.5 py-0.5 bg-mist border border-bark/50 text-forest">MIT</span>
            </div>
            <div className="flex items-center gap-2">
              <a href="https://github.com/henriquevale-dev/herbario-ui" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 border border-forest bg-paper text-forest hover:bg-forest hover:text-paper transition-colors shadow-retro-sm">
                GITHUB ↗
              </a>
              <a href="https://herbario-ui.henriquevale.dev" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 border border-forest bg-forest text-paper hover:bg-foliage transition-colors shadow-retro-sm">
                DEMO ↗
              </a>
            </div>
          </div>
        </article>

      </div>
    </section>

    
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20">
      
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5 reveal-on-scroll">
        <div className="inline-flex items-center gap-2 paper-cutout px-2.5 py-0.5 shadow-retro-sm font-mono text-[11px] text-forest">
          <span className="bg-forest text-paper px-1.5 py-0.5">SEC.03</span>
          <span>CONTATO &amp; COLABORAÇÃO</span>
        </div>
        <div className="font-mono text-[11px] text-forest bg-paper/85 border border-bark/60 px-2 py-0.5">
          ABERTO A PROJETOS
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">

        
        <div className="lg:col-span-5 space-y-3.5 reveal-on-scroll">
          <div className="paper-cutout p-4 sm:p-5 shadow-collage relative -rotate-[0.35deg]">
            <div className="archival-tape -top-2.5 left-6 -rotate-2" aria-hidden="true"></div>

            <h2 id="contact-heading" className="font-serif text-3xl sm:text-4xl text-forest leading-tight mb-2.5">
              Iniciar uma <span className="italic text-foliage">conversa</span> técnica.
            </h2>

            <p className="text-xs sm:text-sm text-graphite leading-relaxed mb-4">
              Disponível para liderança frontend, design systems, produtos digitais autorais e consultoria de performance.
            </p>

            
            <div className="space-y-2 border-t border-bark/30 pt-3.5">
              
              <div className="bg-mist/70 border border-bark/50 px-3 py-2">
                <div className="font-mono text-[9px] text-earth uppercase">01 // E-MAIL DIRETO</div>
                <div className="flex flex-wrap items-center justify-between gap-2 mt-0.5">
                  <a href={`mailto:${emailAddress}`} className="font-mono text-xs font-semibold text-forest underline decoration-olive underline-offset-4 hover:text-foliage">
                    {emailAddress}
                  </a>
                  <button id="copy-email-btn" type="button" className={`px-2 py-0.5 border border-forest font-mono text-[10px] hover:bg-forest hover:text-paper transition-colors shadow-retro-sm cursor-pointer ${copyState === 'copied' ? 'bg-forest text-paper' : 'bg-paper text-forest'}`} aria-label="Copiar endereço de e-mail" onClick={copyEmail}>
                    {copyState === 'copied' ? '[COPIED ✓]' : copyState === 'select' ? '[SELECT]' : '[COPY]'}
                  </button>
                </div>
              </div>

              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                <a href="https://github.com/Davi0110" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-mist/70 border border-bark/50 px-3 py-2 hover:border-forest hover:bg-paper transition-colors group font-mono">
                  <div>
                    <span className="block text-[9px] text-earth uppercase">02 // GITHUB</span>
                    <span className="text-xs font-semibold text-forest group-hover:underline">github.com/Davi0110</span>
                  </div>
                  <span className="text-xs text-forest">↗</span>
                </a>

                <a href="https://linkedin.com/in/henriquevale-dev" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-mist/70 border border-bark/50 px-3 py-2 hover:border-forest hover:bg-paper transition-colors group font-mono">
                  <div>
                    <span className="block text-[9px] text-earth uppercase">03 // LINKEDIN</span>
                    <span className="text-xs font-semibold text-forest group-hover:underline">linkedin.com/in/henriquevale-dev</span>
                  </div>
                  <span className="text-xs text-forest">↗</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        
        <div className="lg:col-span-7 reveal-on-scroll">
          <div className="paper-cutout p-4 sm:p-5 shadow-collage relative">
            <div className="flex items-center justify-between border-b border-bark/30 pb-2 mb-3.5 font-mono text-[11px]">
              <span className="font-semibold text-forest">TRANSMISSION_FORM.SH</span>
              <span className="text-earth">VALIDAÇÃO ESTRITA // ENVIO DIRETO</span>
            </div>

            <form id="contact-form" noValidate={true} className="space-y-3" onSubmit={submitContactForm}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                
                <div>
                  <label htmlFor="sender-name" className="block font-mono text-[11px] font-medium text-forest uppercase mb-1">
                    01. Nome Completo *
                  </label>
                  <input id="sender-name" name="name" type="text" required={true} autoComplete="name" placeholder="Ex: Clara Monteiro" aria-invalid={fieldErrors.name ? 'true' : undefined} className={`w-full px-3 py-1.5 bg-paper border border-bark text-graphite font-sans text-sm placeholder:text-stone focus:border-forest focus:bg-white transition-colors ${fieldErrors.name ? 'field-invalid' : ''}`} />
                  <p id="error-name" className={`font-mono text-[10px] text-bark bg-mist px-2 py-0.5 mt-1 border-l-2 border-earth ${fieldErrors.name ? '' : 'hidden'}`} role="alert">{fieldErrors.name ? `[ERR] ${fieldErrors.name}` : ''}</p>
                </div>

                
                <div>
                  <label htmlFor="sender-email" className="block font-mono text-[11px] font-medium text-forest uppercase mb-1">
                    02. Seu E-mail *
                  </label>
                  <input id="sender-email" name="email" type="email" required={true} autoComplete="email" placeholder="clara@estudio.com" aria-invalid={fieldErrors.email ? 'true' : undefined} className={`w-full px-3 py-1.5 bg-paper border border-bark text-graphite font-sans text-sm placeholder:text-stone focus:border-forest focus:bg-white transition-colors ${fieldErrors.email ? 'field-invalid' : ''}`} />
                  <p id="error-email" className={`font-mono text-[10px] text-bark bg-mist px-2 py-0.5 mt-1 border-l-2 border-earth ${fieldErrors.email ? '' : 'hidden'}`} role="alert">{fieldErrors.email ? `[ERR] ${fieldErrors.email}` : ''}</p>
                </div>
              </div>

              
              <div>
                <label htmlFor="sender-subject" className="block font-mono text-[11px] font-medium text-forest uppercase mb-1">
                  03. Assunto *
                </label>
                <input id="sender-subject" name="subject" type="text" required={true} placeholder="Proposta de Projeto / Consultoria / Colaboração" aria-invalid={fieldErrors.subject ? 'true' : undefined} className={`w-full px-3 py-1.5 bg-paper border border-bark text-graphite font-sans text-sm placeholder:text-stone focus:border-forest focus:bg-white transition-colors ${fieldErrors.subject ? 'field-invalid' : ''}`} />
                <p id="error-subject" className={`font-mono text-[10px] text-bark bg-mist px-2 py-0.5 mt-1 border-l-2 border-earth ${fieldErrors.subject ? '' : 'hidden'}`} role="alert">{fieldErrors.subject ? `[ERR] ${fieldErrors.subject}` : ''}</p>
              </div>

              
              <div>
                <label htmlFor="sender-message" className="block font-mono text-[11px] font-medium text-forest uppercase mb-1">
                  04. Mensagem *
                </label>
                <textarea id="sender-message" name="message" rows="3" required={true} placeholder="Descreva o contexto, objetivos e prazos do seu projeto..." aria-invalid={fieldErrors.message ? 'true' : undefined} className={`w-full px-3 py-1.5 bg-paper border border-bark text-graphite font-sans text-sm placeholder:text-stone focus:border-forest focus:bg-white transition-colors resize-y ${fieldErrors.message ? 'field-invalid' : ''}`}></textarea>
                <p id="error-message" className={`font-mono text-[10px] text-bark bg-mist px-2 py-0.5 mt-1 border-l-2 border-earth ${fieldErrors.message ? '' : 'hidden'}`} role="alert">{fieldErrors.message ? `[ERR] ${fieldErrors.message}` : ''}</p>
              </div>

              
              <div id="form-status" className={`${formStatus ? '' : 'hidden'} p-2.5 border border-forest bg-mist font-mono text-[11px] text-forest`} role="status" aria-live="polite">
                {formStatus?.type === 'error' && <><strong>[VALIDATION_HALT]</strong> Corrija os campos assinalados acima antes de transmitir.</>}
                {formStatus?.type === 'success' && (
                  <div className="space-y-1.5">
                    <div><strong>[DISPATCH_READY]</strong> Pacote validado para <u>{emailAddress}</u>.</div>
                    <div>Abrindo seu cliente de e-mail padrão para concluir o envio autenticado. Caso não abra automaticamente, <a href={formStatus.mailtoUrl} className="underline font-semibold text-foliage">clique aqui para disparar a mensagem ↗</a>.</div>
                  </div>
                )}
              </div>

              
              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <button type="submit" className="btn-retro bg-forest text-paper hover:bg-foliage">
                  <svg width="13" height="13" viewBox="0 0 12 12" className="pixel-art" aria-hidden="true">
                    <rect x="1" y="5" width="7" height="2" fill="currentColor" />
                    <rect x="6" y="3" width="2" height="2" fill="currentColor" />
                    <rect x="8" y="5" width="2" height="2" fill="currentColor" />
                    <rect x="6" y="7" width="2" height="2" fill="currentColor" />
                  </svg>
                  <span>Enviar mensagem</span>
                </button>

                <span className="font-mono text-[10px] text-earth">
                  * Transmissão direta autenticada
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>

      
      <footer className="mt-10 pt-5 border-t border-forest/40 reveal-on-scroll">
        <div className="paper-cutout px-4 py-4 sm:px-6 sm:py-5 shadow-retro flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="font-mono text-[10px] uppercase tracking-widest text-earth">
              COLOPHON // EDIÇÃO DIGITAL INDEPENDENTE — 2026
            </div>
            <div className="font-serif text-xl sm:text-2xl text-forest">
              Davi Coelho Almeida — Engenharia de Software &amp; Design Editorial
            </div>
            <p className="font-mono text-[11px] text-graphite">
              Composto entre a névoa da Fanal Forest (32°48'N) e a arquitetura web contemporânea © 2026.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-1.5 font-mono text-[11px] text-forest shrink-0">
            <span className="px-2 py-0.5 bg-mist border border-bark/60">BUILD: HTML5 / SVG / JS</span>
            <span className="text-earth text-[10px]">EOF // END OF TRANSMISSION</span>
          </div>
        </div>
      </footer>
    </section>

  </main>

  
  <button id="back-to-top" type="button" aria-label="Voltar ao topo da página" className={`fixed right-5 bottom-6 z-40 transition-all duration-300 bg-paper border border-forest shadow-retro px-3.5 py-2.5 font-mono text-xs text-forest hover:bg-forest hover:text-paper flex items-center gap-2 cursor-pointer ${showBackToTop ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none translate-y-3'}`} onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
    <svg width="14" height="14" viewBox="0 0 12 12" className="pixel-art" aria-hidden="true">
      <rect x="5" y="2" width="2" height="2" fill="currentColor" />
      <rect x="3" y="4" width="2" height="2" fill="currentColor" />
      <rect x="7" y="4" width="2" height="2" fill="currentColor" />
      <rect x="5" y="4" width="2" height="6" fill="currentColor" />
    </svg>
    <span className="hidden sm:inline">TOP</span>
  </button>

  
    </div>
  );
}
