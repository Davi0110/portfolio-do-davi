import { useEffect } from 'react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="project-modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="window-frame project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="window-titlebar">
          <span className="window-title">Propriedades do Projeto</span>
          <button
            className="window-control window-control-close modal-close"
            onClick={onClose}
            type="button"
            aria-label="Fechar detalhes do projeto"
          >
            ×
          </button>
        </div>
        <div className="project-modal-body">
          <div className="project-modal-heading">
            <span className="project-modal-icon" aria-hidden="true">{project.icon}</span>
            <div>
              <span className="project-modal-badge">{project.badge}</span>
              <h2 id="project-modal-title">{project.name}</h2>
            </div>
          </div>
          <p className="project-modal-description">{project.details}</p>
          <div className="project-modal-tags" aria-label="Tecnologias utilizadas">
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <div className="project-modal-actions">
            <button className="retro-button" onClick={onClose} type="button">OK</button>
          </div>
        </div>
      </section>
    </div>
  );
}
