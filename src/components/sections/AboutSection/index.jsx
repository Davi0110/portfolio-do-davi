const AboutSection = () => {
  return (
    <section
      id="sobre-mim"
      className="home-section about-section py-5 min-vh-100 d-flex align-items-center"
    >
      <div className="container">
        <div className="row align-items-center justify-content-center g-5">
          {/* Coluna da Foto de Perfil */}
          <div className="col-12 col-md-6 col-lg-5 text-center">
            <div className="position-relative d-inline-block">
              <img
                className="about-image img-fluid rounded-circle shadow-lg border border-4"
                src="https://placehold.co/300x300"
                alt="Retrato Frontal"
                style={{ width: "280px", height: "280px", objectFit: "cover" }}
              />
            </div>
          </div>

          {/* Coluna de Informações e Apresentação */}
          <div className="col-12 col-md-10 col-lg-7 text-center text-lg-start">
            <div className="card border-0 bg-transparent">
              <div className="card-body p-0">
                <span className="badge home-kicker fw-bold text-uppercase px-3 py-2 mb-3 rounded-pill">
                  Sobre Mim
                </span>

                <h1 className="about-title titulo-principal display-4 fw-bold mb-2">
                  Davi Coelho Almeida
                </h1>

                <p className="about-role titulos-secundarios lead fw-semibold mb-4">
                  Programador | Front-End
                </p>

                <p className="about-copy paragrafos fs-5 lh-lg mb-4">
                  Meu nome é Davi Coelho Almeida, tenho 16 anos, estudo na
                  Escola Estadual Professora Sebastiana de Almeida e Silva
                  (EEPSAS), onde faço o ensino médio e curso desenvolvimento de
                  sistemas, dentro da programação atuo no Front-End. Sou
                  entusiasta da tecnologia, inglês, exatas, teologia, romance e
                  arte.
                </p>

                {/* Call to Actions / Botões Auxiliares */}
                <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
                  <a
                    href="#contato"
                    className="btn btn-bonsai btn-lg shadow-sm fw-bold px-4"
                  >
                    Entre em Contato
                  </a>
                  <a
                    href="#portfolio"
                    className="btn btn-outline-bonsai btn-lg fw-bold px-4"
                  >
                    Ver Portfólio
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
