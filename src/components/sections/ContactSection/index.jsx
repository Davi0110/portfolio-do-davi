const ContactSection = () => {
  return (
    <section id="contato" className="home-section contact-section py-5">
      <div className="container">
        {/* Título Principal */}
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h1 className="section-title fw-bold display-5">Seção de Contato</h1>
            <p className="section-description">
              Entre em contato comigo pelas seguintes redes sociais:
            </p>
          </div>
        </div>

        <div className="row g-4 align-items-stretch">
          {/* Coluna da Imagem e Texto Informativo */}
          <div className="col-12 col-lg-6">
            <div className="contact-card card h-100 p-4">
              <img
                src="https://placehold.co/600x600"
                alt="Imagem de Contato"
                className="contact-image img-fluid rounded mb-4 w-100 object-fit-cover"
                style={{ maxHeight: "350px" }}
              />
              <p className="contact-copy lh-base mb-0">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Alias
                accusamus esse atque, aliquam aspernatur distinctio soluta rem
                fuga autem nihil sequi quis architecto suscipit veniam
                repellendus magnam hic necessitatibus corrupti?
              </p>
            </div>
          </div>

          {/* Coluna do Formulário de Contato */}
          <div className="col-12 col-lg-6">
            <div className="contact-card card h-100 p-4 p-md-5">
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="mb-3">
                  <label
                    htmlFor="exampleFormControlInput1"
                    className="form-label fw-semibold"
                  >
                    Email address
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg shadow-sm"
                    id="exampleFormControlInput1"
                    placeholder="name@example.com"
                  />
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="exampleFormControlTextarea1"
                    className="form-label fw-semibold"
                  >
                    Example textarea
                  </label>
                  <textarea
                    className="form-control form-control-lg shadow-sm"
                    id="exampleFormControlTextarea1"
                    rows="5"
                    placeholder="Digite sua mensagem aqui..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                    className="btn btn-bonsai btn-lg w-100 shadow-sm fw-bold"
                >
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
