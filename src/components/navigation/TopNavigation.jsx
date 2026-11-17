import { useEffect, useRef, useState } from 'react';
import './top-navigation.css';

const links = [
  { href: '#inicio', icon: '📇', label: 'Início' },
  { href: '#projetos', icon: '📁', label: 'Projetos' },
  { href: '#habilidades', icon: '⚙️', label: 'Habilidades' },
  { href: '#contato', icon: '💬', label: 'Contato' },
];

export default function TopNavigation() {
  const [time, setTime] = useState('');
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const taskbarRef = useRef(null);
  const currentSiteUrl = `${window.location.origin}${window.location.pathname}`;

  useEffect(() => {
    const updateClock = () => {
      setTime(
        new Intl.DateTimeFormat('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date()),
      );
    };

    updateClock();
    const intervalId = window.setInterval(updateClock, 15_000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!isStartMenuOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (taskbarRef.current && !taskbarRef.current.contains(event.target)) {
        setIsStartMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsStartMenuOpen(false);
    };

    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isStartMenuOpen]);

  const closeStartMenu = () => setIsStartMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="browser-menubar">
          <nav aria-label="Menu do navegador">
            <span><u>A</u>rquivo</span>
            <span><u>E</u>ditar</span>
            <span>E<u>x</u>ibir</span>
            <span><u>F</u>avoritos</span>
            <span><u>F</u>erramentas</span>
            <span><u>A</u>juda</span>
          </nav>
          <span className="browser-brand">Alpine Explorer 6.0</span>
        </div>

        <div className="browser-toolbar">
          <div className="browser-actions">
            <a className="retro-button" href="#inicio" title="Voltar ao início">
              <span aria-hidden="true">⬅</span>
              <span className="browser-action-label">Voltar</span>
            </a>
            <a className="retro-button" href="#projetos" title="Ir para projetos">
              <span aria-hidden="true">📁</span>
              <span className="browser-action-label">Pastas</span>
            </a>
            <a className="retro-button browser-home" href="#inicio" title="Início">
              <span aria-hidden="true">🏠</span>
              <span className="browser-action-label">Início</span>
            </a>
          </div>

          <div className="address-row">
            <span className="address-label">Endereço</span>
            <a className="address-value" href={currentSiteUrl}>
              <span aria-hidden="true">🏔️</span>
              <span>{currentSiteUrl}</span>
            </a>
            <a className="retro-button address-go" href="#projetos">
              <span aria-hidden="true">▶</span>
              Ir
            </a>
          </div>
        </div>
      </header>

      <footer className="taskbar" ref={taskbarRef}>
        {isStartMenuOpen && (
          <nav className="start-menu" id="start-menu" aria-label="Menu Iniciar">
            <div className="start-menu-brand">ALPINE 2000</div>
            <div className="start-menu-items">
              {links.map(({ href, icon, label }) => (
                <a href={href} key={href} onClick={closeStartMenu}>
                  <span aria-hidden="true">{icon}</span>
                  {label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  closeStartMenu();
                }}
              >
                <span aria-hidden="true">🏔️</span>
                Voltar ao topo
              </button>
            </div>
          </nav>
        )}

        <div className="taskbar-links">
          <button
            className={`start-button${isStartMenuOpen ? ' active' : ''}`}
            type="button"
            aria-expanded={isStartMenuOpen}
            aria-controls="start-menu"
            onClick={() => setIsStartMenuOpen((isOpen) => !isOpen)}
          >
            <span aria-hidden="true">🌲</span>
            <span>Iniciar</span>
          </button>
          <span className="taskbar-divider" aria-hidden="true" />
          {links.map(({ href, icon, label }) => (
            <a className="taskbar-tab" href={href} key={href}>
              <span aria-hidden="true">{icon}</span>
              <span>{label}</span>
            </a>
          ))}
        </div>

        <div className="system-tray">
          <span className="tray-indicator" title="Riacho alpino" aria-hidden="true">🏔️</span>
          <time className="tray-clock font-mono" aria-label="Horário atual">
            {time}
          </time>
        </div>
      </footer>
    </>
  );
}
