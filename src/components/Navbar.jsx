import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#inicio">
          <i className="bi bi-camera me-2"></i>
          ProPhoto
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Abrir menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <a className="nav-link" href="#inicio">
                Inicio
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#portfolio">
                Portafolio
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#packages">
                Paquetes
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#contact">
                Contacto
              </a>
            </li>

            <li className="nav-item ms-lg-3">
              <Link
                className="btn btn-outline-warning"
                to="/solicitudes"
              >
                <i className="bi bi-clipboard-data me-1"></i>
                Solicitudes
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;