import { skills, technologies } from '../../data/portfolioData';
import './skills-section.css';

export default function SkillsSection() {
  return (
    <section className="section-anchor" id="habilidades" aria-labelledby="skills-title">
      <div className="window-frame skills-window">
        <div className="window-titlebar">
          <span className="window-title" id="skills-title">
            <span aria-hidden="true">⚙️</span>
            Propriedades do Sistema — Gerenciador de Competências
          </span>
          <span className="window-controls" aria-hidden="true">
            <span className="window-control">?</span>
            <span className="window-control window-control-close">×</span>
          </span>
        </div>

        <div className="skills-tabs" aria-hidden="true">
          <span className="skills-tab skills-tab-active">Geral &amp; Stack</span>
          <span className="skills-tab">Hardware &amp; Ferramentas</span>
        </div>

        <div className="skills-content">
          <div className="skill-ratings">
            <div className="skills-subheading">
              <span className="skills-computer" aria-hidden="true">🖥️</span>
              <div>
                <h2>Especificações Técnicas do Desenvolvedor</h2>
                <p>Índice de proficiência por área de atuação</p>
              </div>
            </div>

            {skills.map(({ label, percentage }) => (
              <div className="skill-rating" key={label}>
                <div className="skill-rating-label">
                  <span>{label}</span>
                  <strong>{percentage}%</strong>
                </div>
                <div
                  className="progress-track"
                  role="progressbar"
                  aria-label={label}
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <span className={`progress-fill progress-fill-${percentage}`} />
                </div>
              </div>
            ))}
          </div>

          <div className="technology-panel">
            <h2>📋 Dispositivos &amp; Tecnologias Instaladas</h2>
            <div className="technology-grid">
              {technologies.map(({ icon, name, info, tone }) => (
                <div className="technology-card" key={name}>
                  <span className="technology-icon" aria-hidden="true">{icon}</span>
                  <strong>{name}</strong>
                  <span className={`technology-info technology-info-${tone}`}>{info}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
