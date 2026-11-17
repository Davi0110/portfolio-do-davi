import './welcome-section.css';

const specialties = [
  { icon: '🐢', label: 'Código Limpo', color: 'specialty-white' },
  { icon: '🦜', label: 'Design Retrô', color: 'specialty-yellow' },
  { icon: '🥥', label: 'Web Full-Stack', color: 'specialty-coral' },
];

export default function WelcomeSection() {
  return (
    <div className="welcome-column">
      <section className="welcome-note collage-paper collage-box">
        <span className="tape tape-teal welcome-tape" aria-hidden="true" />
        <span className="welcome-label">📌 NOTAS DE CADERNO • BEM-VINDO</span>
        <h2>Olá! Bem-vindo à minha página pessoal na rede.</h2>
        <p>
          Este portfólio reúne meus projetos de programação em um formato inspirado nos
          desktops do início dos anos 2000, álbuns de figurinhas e passeios ao ar livre
          entre o mar e a natureza.
        </p>
        <div className="specialty-box">
          <p>SELOS DE ESPECIALIDADE:</p>
          <div className="specialty-list">
            {specialties.map(({ icon, label, color }) => (
              <span className={`specialty-badge ${color}`} key={label}>
                <span aria-hidden="true">{icon}</span>
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="window-frame terminal-window" aria-labelledby="terminal-title">
        <div className="window-titlebar">
          <span className="window-title" id="terminal-title">
            <span aria-hidden="true">💻</span>
            C:\WINDOWS\system32\cmd.exe
          </span>
          <span className="window-controls" aria-hidden="true">
            <span className="window-control">_</span>
            <span className="window-control">□</span>
            <span className="window-control window-control-close">×</span>
          </span>
        </div>
        <div className="terminal-body font-vt">
          <p className="terminal-os">Microsoft Windows XP [Versão 5.1.2600]</p>
          <p className="terminal-copyright">(C) Copyright 1985-2001 Microsoft Corp.</p>
          <p className="terminal-command">C:\Meus Documentos\Portfolio&gt; info.bat</p>
          <p>• Status: Disponível para novos projetos</p>
          <p>• Foco: Desenvolvimento Web &amp; Interfaces</p>
          <p>• Local: Costa Tropical, Brasil 🌴<span className="blink-cursor">_</span></p>
          <div className="terminal-footer">
            <span>Dica: Clique no nome na ficha para editar.</span>
            <a className="retro-button" href="#projetos">Abrir Pastas ▶</a>
          </div>
        </div>
      </section>
    </div>
  );
}
