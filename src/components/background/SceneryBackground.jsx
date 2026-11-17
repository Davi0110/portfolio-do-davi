import './scenery-background.css';

export default function SceneryBackground() {
  return (
    <div className="scenery-background" aria-hidden="true">
      <span className="scenery-sun" />
      <span className="scenery-cloud scenery-cloud-one" />
      <span className="scenery-cloud scenery-cloud-two" />
      <span className="scenery-cloud scenery-cloud-three" />
      <span className="scenery-hill scenery-hill-back" />
      <span className="scenery-hill scenery-hill-front" />
      <svg className="scenery-palm" viewBox="0 0 24 28" fill="none">
        <rect x="10" y="14" width="4" height="14" fill="#6D4C41" />
        <rect x="11" y="14" width="1" height="14" fill="#8D6E63" />
        <rect x="4" y="8" width="16" height="4" fill="#2E7D32" />
        <rect x="2" y="10" width="4" height="4" fill="#388E3C" />
        <rect x="18" y="10" width="4" height="4" fill="#388E3C" />
        <rect x="6" y="5" width="12" height="3" fill="#4CAF50" />
      </svg>
      <svg className="scenery-giraffe" viewBox="0 0 20 28" fill="none">
        <rect x="10" y="8" width="4" height="14" fill="#FFCA28" />
        <rect x="6" y="18" width="10" height="6" fill="#FFCA28" />
        <rect x="6" y="24" width="2" height="4" fill="#FFB300" />
        <rect x="14" y="24" width="2" height="4" fill="#FFB300" />
        <rect x="10" y="4" width="6" height="4" fill="#FFCA28" />
        <rect x="11" y="2" width="1" height="2" fill="#6D4C41" />
        <rect x="13" y="2" width="1" height="2" fill="#6D4C41" />
        <rect x="14" y="5" width="1" height="1" fill="#231F20" />
        <rect x="11" y="11" width="2" height="2" fill="#D84315" />
        <rect x="8" y="19" width="2" height="2" fill="#D84315" />
      </svg>
      <div className="scenery-ocean" />
      <div className="scenery-sand">
        <svg className="scenery-crab" viewBox="0 0 16 12" fill="none">
          <rect x="4" y="4" width="8" height="5" fill="#FF5722" />
          <rect x="2" y="2" width="2" height="3" fill="#FF7043" />
          <rect x="12" y="2" width="2" height="3" fill="#FF7043" />
          <rect x="5" y="5" width="1" height="1" fill="#fff" />
          <rect x="10" y="5" width="1" height="1" fill="#fff" />
          <rect x="2" y="9" width="2" height="2" fill="#D84315" />
          <rect x="12" y="9" width="2" height="2" fill="#D84315" />
        </svg>
        <svg className="scenery-turtle" viewBox="0 0 18 12" fill="none">
          <rect x="4" y="3" width="9" height="5" fill="#2E7D32" />
          <rect x="6" y="2" width="5" height="1" fill="#4CAF50" />
          <rect x="6" y="4" width="2" height="2" fill="#81C784" />
          <rect x="9" y="4" width="2" height="2" fill="#81C784" />
          <rect x="13" y="5" width="3" height="3" fill="#A5D6A7" />
          <rect x="14" y="5" width="1" height="1" fill="#231F20" />
          <rect x="4" y="8" width="3" height="2" fill="#81C784" />
          <rect x="10" y="8" width="3" height="2" fill="#81C784" />
        </svg>
      </div>
    </div>
  );
}
