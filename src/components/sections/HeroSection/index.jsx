const HeroSection = () => {
  return (
    <section id="hero" className="home-section hero-section d-flex align-items-center py-5">
      <div className="container">
        <div className="row align-items-center text-light text-center text-lg-start g-5">
          {/* Coluna de Conteúdo / Texto */}
          <div className="col-12 col-lg-5">
            <span className="badge home-kicker fw-bold text-uppercase px-3 py-2 mb-3 rounded-pill">
              Bem-vindo ao meu portfólio
            </span>
            <h1 className="display-3 fw-bold mb-3">
              Título da Hero / Nome
            </h1>
            <p className="lead mb-4 fs-4">
              Subtítulo / Especialidade Principal
            </p>
            <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
                <a href="#contato" className="btn btn-bonsai btn-lg fw-bold shadow-sm px-4">
                Fale Comigo
              </a>
              <a href="#outros-projetos" className="btn btn-outline-bonsai btn-lg fw-bold px-4">
                Ver Projetos
              </a>
            </div>
          </div>

          {/* Coluna de Imagem */}
          <div className="col-12 col-lg-7">
            <div className="position-relative">
              <img 
                src="https://placehold.co/800x600" 
                alt="Imagem Principal" 
                className="hero-image img-fluid rounded shadow-lg w-100 object-fit-cover" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;