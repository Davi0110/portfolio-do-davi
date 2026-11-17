import { useState } from 'react';
import { projects } from '../../data/portfolioData';
import ProjectModal from './ProjectModal';
import './projects.css';

function WindowControls() {
  return (
    <span className="window-controls" aria-hidden="true">
      <span className="window-control">_</span>
      <span className="window-control">□</span>
      <span className="window-control window-control-close">×</span>
    </span>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="section-anchor" id="projetos" aria-labelledby="projects-title">
      <div className="window-frame projects-window">
        <div className="window-titlebar">
          <span className="window-title" id="projects-title">
            <span aria-hidden="true">📂</span>
            Meus Projetos — Windows Explorer
          </span>
          <WindowControls />
        </div>

        <div className="explorer-menu" aria-hidden="true">
          <span>Arquivo</span>
          <span>Editar</span>
          <span>Exibir</span>
          <span>Favoritos</span>
          <span>Ferramentas</span>
          <span>Ajuda</span>
        </div>

        <div className="projects-content">
          <p className="projects-intro">
            Clique em uma pasta de projeto para abrir as propriedades e visualizar os detalhes técnicos:
          </p>
          <div className="project-grid">
            {projects.map((project, index) => (
              <button
                className="project-card collage-paper"
                key={project.name}
                onClick={() => setSelectedProject(project)}
                type="button"
                aria-label={`Abrir detalhes do projeto ${project.name}`}
              >
                <span
                  className={`project-tape tape ${index === 1 ? 'tape-coral' : ''} ${index === 2 ? 'tape-teal' : ''}`}
                  aria-hidden="true"
                />
                <span className="project-card-meta">
                  <span className={`project-folder-label project-folder-${project.palette}`}>
                    PASTA_0{index + 1}
                  </span>
                  <span className={`project-status ${project.status === 'Concluído' ? '' : 'project-status-progress'}`}>
                    {project.status}
                  </span>
                </span>
                <span className={`project-art project-art-${project.palette}`}>
                  <span className="project-emoji" aria-hidden="true">{project.icon}</span>
                  <span className="project-executable font-mono">{project.executable}</span>
                </span>
                <span className="project-name">{project.name}</span>
                <span className="project-description">{project.description}</span>
                <span className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span className="technology-tag" key={technology}>{technology}</span>
                  ))}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="explorer-status">
          <span>{projects.length} objetos selecionáveis</span>
          <span>Meu Computador • Disco Local (C:)</span>
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
