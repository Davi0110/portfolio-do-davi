const CardProject = ({ ...props }) => {
  return (
    <div className="project-card card h-100 overflow-hidden">
      <img
        src={props.imageSrc || "https://placehold.co/600x400"}
        className="card-img-top object-fit-cover"
        style={{ height: '200px' }}
        alt={props.title || "Imagem do Projeto"}
      />

      <div className="card-body d-flex flex-column p-4">
        <h5 className="card-title fw-bold mb-2">
          {props.title || "Título do Projeto"}
        </h5>

        <p className="card-text mb-4 flex-grow-1">
          {props.text || "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante."}
        </p>

        <a
          href={props.linkUrl || "#"}
          className="btn btn-bonsai fw-bold w-100 shadow-sm mt-auto"
          target="_blank"
          rel="noopener noreferrer"
        >
          {props.linkText || "Ver Projeto"}
        </a>
      </div>
    </div>
  );
};

export default CardProject;