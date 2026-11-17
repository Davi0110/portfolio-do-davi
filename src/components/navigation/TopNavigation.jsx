import { useEffect, useState } from 'react';
import './top-navigation.css';

const links = [
  { href: '#inicio', icon: '📇', label: 'Início' },
  { href: '#projetos', icon: '📁', label: 'Projetos' },
  { href: '#habilidades', icon: '⚙️', label: 'Habilidades' },
  { href: '#contato', icon: '🦋', label: 'Contato' },
];

export default function TopNavigation() {
  const [time, setTime] = useState('');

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

  return (
    <header className="site-header">
      <nav className="taskbar-nav" aria-label="Navegação principal">
        <div className="taskbar-links">
          <a className="start-button" href="#inicio">
            <span aria-hidden="true">🪟</span>
            <span>Iniciar</span>
          </a>
          <span className="taskbar-divider" aria-hidden="true" />
          {links.map(({ href, icon, label }) => (
            <a className="taskbar-tab" href={href} key={href}>
              <span aria-hidden="true">{icon}</span>
              <span>{label}</span>
            </a>
          ))}
        </div>

        <div className="system-tray">
          <span className="tray-indicator" title="Conexão ativa" aria-label="Conexão ativa">
            🌐
          </span>
          <span className="tray-indicator" title="Volume do sistema" aria-label="Volume do sistema">
            🔊
          </span>
          <time className="tray-clock font-mono" aria-label="Horário atual">
            {time}
          </time>
        </div>
      </nav>

      <div className="address-bar" aria-label="Barra de endereço ilustrativa">
        <span className="address-label">Endereço</span>
        <span className="address-value">
          http://www.geocities.com/tropical_zoo/lucas_silva_dev.html
        </span>
        <a className="retro-button address-go" href="#projetos">
          <span aria-hidden="true">▶</span> Ir
        </a>
      </div>
    </header>
  );
}
