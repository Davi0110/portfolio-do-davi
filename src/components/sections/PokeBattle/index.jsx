import battleImage from "../../../assets/img/battleImage.jpg";
import CallToAction from "./CallToAction";
import FeatureCard from "./FeatureCard";

const PokeBattle = () => {
  return (
    <div className="container py-5" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="row">
        <FeatureCard
          title="CONSTRUTOR DE TIME"
          subtitle="Monte e Salve Múltiplas Equipes de 6!"
          bgColor="bg-warning"
          textColor="text-dark"
          icon="🔴"
        >
          <div
            className="bg-white rounded-3 shadow w-100 p-2"
            style={{ height: "180px", border: "8px solid #222" }}
          >
            <div className="bg-light h-100 w-100 rounded-1 d-flex flex-column p-2 text-start">
              <div className="border-bottom pb-1 mb-2 text-muted small">
                Pokédex Mockup...
              </div>
              <div
                className="bg-secondary bg-opacity-25 w-75 rounded mb-2"
                style={{ height: "15px" }}
              ></div>
              <div
                className="bg-secondary bg-opacity-25 w-100 rounded mb-2"
                style={{ height: "15px" }}
              ></div>
              <div
                className="bg-secondary bg-opacity-25 w-50 rounded"
                style={{ height: "15px" }}
              ></div>
            </div>
          </div>
        </FeatureCard>

        <FeatureCard
          title="BATALHAS EM TURNOS ÉPICAS"
          subtitle="Cálculo de Dano Preciso e Estratégia em Tempo Real!"
          bgColor="bg-danger"
          textColor="text-white"
          icon="💥"
          imageSrc={battleImage}
          imageAlt="Batalha Pokémon Pixelada"
        />
      </div>

      <CallToAction />
    </div>
  );
};

export default PokeBattle;
