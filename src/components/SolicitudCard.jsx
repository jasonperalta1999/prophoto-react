import { Link } from "react-router-dom";

function SolicitudCard({ solicitud }) {
  const nombreCliente =
    solicitud.cliente?.nombre || "Cliente sin identificar";

  const emailCliente =
    solicitud.cliente?.email || "Correo no disponible";

  const telefonoCliente =
    solicitud.cliente?.telefono || "Teléfono no disponible";

  const presupuesto = Number(
    solicitud.presupuestoEstimado || 0
  ).toLocaleString("es-CL");

  return (
    <div className="col-md-6 col-xl-4">
      <article className="card h-100 border-0 shadow">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-3">
            <h5 className="card-title fw-bold mb-0">
              {nombreCliente}
            </h5>

            <span className="badge text-bg-warning">
              {solicitud.estado || "Sin estado"}
            </span>
          </div>

          <p className="mb-2">
            <i className="bi bi-envelope me-2"></i>
            {emailCliente}
          </p>

          <p className="mb-2">
            <i className="bi bi-telephone me-2"></i>
            {telefonoCliente}
          </p>

          <p className="mb-2">
            <i className="bi bi-camera me-2"></i>
            Paquete: {solicitud.paqueteId || "No indicado"}
          </p>

          <p className="mb-2">
            <i className="bi bi-calendar-event me-2"></i>
            Fecha: {solicitud.fechaEvento || "No indicada"}
          </p>

          <p className="mb-2">
            <i className="bi bi-geo-alt me-2"></i>
            {solicitud.ubicacion || "Ubicación no indicada"}
          </p>

          <p className="fs-5 fw-bold text-dark mt-2">
            Presupuesto: ${presupuesto}
          </p>

          <div className="mt-auto pt-3 d-flex gap-2">
            <Link
              to={`/solicitudes/editar/${solicitud._id}`}
              className="btn btn-outline-dark flex-grow-1"
            >
              <i className="bi bi-pencil-square me-1"></i>
              Editar
            </Link>

            <Link
              to={`/solicitudes/eliminar/${solicitud._id}`}
              className="btn btn-outline-danger flex-grow-1"
            >
              <i className="bi bi-trash me-1"></i>
              Eliminar
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}

export default SolicitudCard;