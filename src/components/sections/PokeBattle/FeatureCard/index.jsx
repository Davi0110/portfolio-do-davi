const FeatureCard = ({
  title,
  subtitle,
  bgColor,
  textColor,
  icon,
  imageSrc,
  imageAlt,
  children,
}) => {
  return (
    <div className="col-md-6 mb-4">
      <div
        className={`card h-100 border-0 rounded-4 shadow-sm overflow-hidden ${bgColor} ${textColor}`}
        style={{ minHeight: "350px" }}
      >
        <div className="card-body p-4 p-md-5 d-flex flex-column">
          <div className="d-flex align-items-center mb-2">
            <span className="fs-1 me-3">{icon}</span>
            <h3
              className="card-title fw-bold mb-0 lh-sm"
              style={{ fontSize: "1.75rem" }}
            >
              {title}
            </h3>
          </div>

          <p className="card-text fw-medium fs-5 mb-4">{subtitle}</p>

          <div className="mt-auto text-center position-relative h-100 d-flex justify-content-center align-items-end">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={imageAlt || title}
                className="w-100 h-100 rounded-top-1"
                style={{ objectFit: "cover" }}
              />
            ) : (
              children
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;
