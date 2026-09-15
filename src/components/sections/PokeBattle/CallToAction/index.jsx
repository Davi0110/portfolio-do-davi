const CallToAction = () => {
  return (
    <div className="row mt-2">
      <div className="col-12">
        <div
          className="card border-0 rounded-4 text-white text-center shadow-lg position-relative overflow-hidden"
          style={{ backgroundColor: "#0a1930" }}
        >
          <div className="card-body p-5">
            <h2 className="fw-bold mb-4 display-6">
              O Ringue Espera por Você.
            </h2>

            <button
              className="btn btn-danger btn-lg rounded-pill px-5 py-3 fw-bold border-2 border-white shadow"
              style={{
                boxShadow: "0 0 20px rgba(220, 53, 69, 0.8) !important",
              }}
            >
              JOGAR AGORA GRÁTIS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
