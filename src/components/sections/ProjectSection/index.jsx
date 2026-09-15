import CardProject from "../../ui/CardProject";

const propsCardProjeto = {
  title: "Nome do Projeto",
  text: "Descrição rápida do projeto destacando as principais tecnologias utilizadas e sua finalidade.",
  linkUrl: "https://google.com",
  linkText: "Visitar Projeto",
  imageSrc: "https://placehold.co/600x400",
};

const ProjectSection = () => {
  return (
    <section id="outros-projetos" className="home-section projects-section py-5">
      <div className="container">
        {/* Cabeçalho da Seção */}
        <div className="row mb-5">
          <div className="col-12 col-lg-8">
            <span className="badge home-kicker fw-bold text-uppercase px-3 py-2 mb-3 rounded-pill">
              Portfólio
            </span>
            <h2 className="section-title display-5 fw-bold mb-2">
              Seção de Projetos
            </h2>
            <p className="section-description lead mb-0">
              Uma coleção de projetos em que eu trabalhei.
            </p>
          </div>
        </div>

        {/* Grid de Projetos */}
        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-4">
            <CardProject {...propsCardProjeto} />
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <CardProject {...propsCardProjeto} />
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <CardProject {...propsCardProjeto} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
