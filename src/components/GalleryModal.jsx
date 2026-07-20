function GalleryModal({ project }) {
  const gallery =
    project?.gallery?.length > 0
      ? project.gallery
      : [project?.image];

  const irAlFormulario = () => {
    const modalElement =
      document.getElementById("galleryModal");

    if (!modalElement) {
      return;
    }

    /*
      Esperamos a que Bootstrap cierre completamente
      el modal antes de desplazarnos al formulario.
    */
    modalElement.addEventListener(
      "hidden.bs.modal",
      () => {
        /*
          Limpieza preventiva por si Bootstrap dejó
          algún fondo oscuro o bloqueo en el body.
        */
        document
          .querySelectorAll(".modal-backdrop")
          .forEach((backdrop) => backdrop.remove());

        document.body.classList.remove("modal-open");
        document.body.style.removeProperty("overflow");
        document.body.style.removeProperty("padding-right");

        const formulario =
          document.getElementById("contact");

        formulario?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      },
      { once: true }
    );
  };

  return (
    <div
      className="modal fade"
      id="galleryModal"
      tabIndex="-1"
      aria-labelledby="galleryModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <div>
              <h5
                className="modal-title fw-bold"
                id="galleryModalLabel"
              >
                {project?.title}
              </h5>

              <span className="badge text-bg-warning mt-1">
                {project?.category}
              </span>
            </div>

            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Cerrar"
            ></button>
          </div>

          <div className="modal-body">
            <div
              id="carouselGaleria"
              className="carousel slide"
              data-bs-interval="false"
              key={project?.title}
            >
              <div className="carousel-indicators">
                {gallery.map((image, index) => (
                  <button
                    key={`indicator-${index}`}
                    type="button"
                    data-bs-target="#carouselGaleria"
                    data-bs-slide-to={index}
                    className={
                      index === 0 ? "active" : ""
                    }
                    aria-current={
                      index === 0 ? "true" : undefined
                    }
                    aria-label={`Fotografía ${index + 1}`}
                  ></button>
                ))}
              </div>

              <div className="carousel-inner rounded">
                {gallery.map((image, index) => (
                  <div
                    key={`${project?.title}-${index}`}
                    className={`carousel-item ${
                      index === 0 ? "active" : ""
                    }`}
                  >
                    <img
                      src={image}
                      className="d-block w-100 gallery-modal-img"
                      alt={`${project?.title} - fotografía ${
                        index + 1
                      }`}
                    />

                    <div className="carousel-caption d-none d-md-block">
                      <span className="badge bg-dark bg-opacity-75">
                        Fotografía {index + 1} de{" "}
                        {gallery.length}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    className="carousel-control-prev"
                    data-bs-target="#carouselGaleria"
                    data-bs-slide="prev"
                  >
                    <span
                      className="carousel-control-prev-icon"
                      aria-hidden="true"
                    ></span>

                    <span className="visually-hidden">
                      Fotografía anterior
                    </span>
                  </button>

                  <button
                    type="button"
                    className="carousel-control-next"
                    data-bs-target="#carouselGaleria"
                    data-bs-slide="next"
                  >
                    <span
                      className="carousel-control-next-icon"
                      aria-hidden="true"
                    ></span>

                    <span className="visually-hidden">
                      Fotografía siguiente
                    </span>
                  </button>
                </>
              )}
            </div>

            <div className="pt-4">
              <h6 className="fw-bold">
                Descripción del trabajo
              </h6>

              <p className="text-muted mb-0">
                {project?.description}
              </p>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-gold"
              data-bs-dismiss="modal"
              onClick={irAlFormulario}
            >
              <i className="bi bi-camera me-2"></i>
              Solicitar presupuesto
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary"
              data-bs-dismiss="modal"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GalleryModal;