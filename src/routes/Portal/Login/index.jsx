const Login = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="col-12 col-sm-8 col-md-6 col-lg-4">
        <form className="card p-4 shadow-sm border-0 rounded-3">
          <div className="mb-4">
            <h2 className="h4 fw-bold mb-1">Acesse sua conta</h2>
            <p className="text-muted small mb-0">Insira seus dados para continuar</p>
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label small fw-medium">
              E-mail
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              placeholder="nome@exemplo.com"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label small fw-medium">
              Senha
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              placeholder="••••••••"
            />
          </div>

          <div className="d-flex justify-content-end mb-3">
            <a href="#forgot" className="text-decoration-none small">
              Esqueceu a senha?
            </a>
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold">
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
