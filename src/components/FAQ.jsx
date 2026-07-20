function FAQ() {
  return (
    <section id="categorias" className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">
          Categorías fotográficas
        </h2>

        <p className="text-muted">
          Conoce las principales áreas en las que trabajamos.
        </p>
      </div>

      <div
        className="accordion shadow-sm"
        id="accordionCategorias"
      >
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              type="button"
              className="accordion-button"
              data-bs-toggle="collapse"
              data-bs-target="#categoriaMatrimonios"
              aria-expanded="true"
              aria-controls="categoriaMatrimonios"
            >
              <i className="bi bi-heart-fill text-warning me-2"></i>
              Fotografía de matrimonios
            </button>
          </h2>

          <div
            id="categoriaMatrimonios"
            className="accordion-collapse collapse show"
            data-bs-parent="#accordionCategorias"
          >
            <div className="accordion-body">
              Cobertura de ceremonias, sesiones de pareja,
              preparación de los novios, celebración y momentos
              especiales. Las fotografías son entregadas editadas
              en alta resolución.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              type="button"
              className="accordion-button collapsed"
              data-bs-toggle="collapse"
              data-bs-target="#categoriaRetratos"
              aria-expanded="false"
              aria-controls="categoriaRetratos"
            >
              <i className="bi bi-person-bounding-box text-warning me-2"></i>
              Retratos profesionales
            </button>
          </h2>

          <div
            id="categoriaRetratos"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionCategorias"
          >
            <div className="accordion-body">
              Sesiones individuales, familiares y artísticas,
              realizadas en estudio o exteriores con iluminación
              profesional y dirección personalizada.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              type="button"
              className="accordion-button collapsed"
              data-bs-toggle="collapse"
              data-bs-target="#categoriaEventos"
              aria-expanded="false"
              aria-controls="categoriaEventos"
            >
              <i className="bi bi-calendar-event text-warning me-2"></i>
              Eventos y celebraciones
            </button>
          </h2>

          <div
            id="categoriaEventos"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionCategorias"
          >
            <div className="accordion-body">
              Cobertura fotográfica para cumpleaños, graduaciones,
              aniversarios, actividades privadas y eventos masivos.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              type="button"
              className="accordion-button collapsed"
              data-bs-toggle="collapse"
              data-bs-target="#categoriaCorporativa"
              aria-expanded="false"
              aria-controls="categoriaCorporativa"
            >
              <i className="bi bi-building text-warning me-2"></i>
              Fotografía corporativa
            </button>
          </h2>

          <div
            id="categoriaCorporativa"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionCategorias"
          >
            <div className="accordion-body">
              Fotografías para empresas, equipos de trabajo,
              productos, espacios corporativos, campañas
              publicitarias y contenido para redes sociales.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;