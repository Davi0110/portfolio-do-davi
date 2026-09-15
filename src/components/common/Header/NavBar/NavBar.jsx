import { NavItem } from "./NavItem";

export const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary header-background">
      <div className="container-fluid">
        <NavItem title="DAVI COELHO ALMEIDA" to="/" />
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <NavItem title="POKÉBATTLE" to="/PokeBattle" />
            <NavItem title="LOGIN" to="/Login" />
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
