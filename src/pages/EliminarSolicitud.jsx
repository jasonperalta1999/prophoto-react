import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  eliminarSolicitud,
  obtenerSolicitudPorId,
} from "../services/solicitudesApi";

function EliminarSolicitud() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [solicitud, setSolicitud] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [eliminando, setEliminando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarSolicitud = async () => {
      setCargando(true);
      setError("");

      try {
        const datos = await obtenerSolicitudPorId(id);
        setSolicitud(datos);
      } catch (error) {
        setError(
          error.message ||
            "No fue posible obtener la solicitud."
        );
      } finally {
        setCargando(false);
      }
    };

    cargarSolicitud();
  }, [id]);

  const confirmarEliminacion = async () => {
    setEliminando(true);
    setError("");

    try {
      await eliminarSolicitud(id);

      alert("¡Solicitud eliminada correctamente!");

      navigate("/solicitudes");
    } catch (error) {
      setError(
        error.message ||
          "No fue posible eliminar la solicitud."
      );
    } finally {
      setEliminando(false);
    }
  };

  const presupuesto = Number(
    solicitud?.presupuestoEstimado || 0
  ).toLocaleString("es-CL");

  return (
    <main className="container py-5">
      <div
        className="mx-auto"
        style={{ maxWidth: "700px" }}
      >
        <div className="mb-4">
          <h1 className="fw-bold">
            Eliminar solicitud
          </h1>

          <p className="text-muted">
            Revisa los datos antes de confirmar la eliminación.
          </p>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {cargando && (
          <div className="text-center py-5">
            <div
              className="spinner-border text-dark"
              role="status"
            >
              <span className="visually-hidden">
                Cargando...
              </span>
            </div>

            <p className="mt-3">
              Cargando solicitud...
            </p>
          </div>
        )}

        {!cargando && solicitud && (
          <div className="card border-0 shadow p-4">
            <div className="alert alert-warning">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>

              Esta acción eliminará definitivamente la solicitud.
            </div>

            <h4 className="fw-bold mb-4">
              {solicitud.cliente?.nombre ||
                "Cliente sin identificar"}
            </h4>

            <p>
              <strong>Correo:</strong>{" "}
              {solicitud.cliente?.email ||
                "No disponible"}
            </p>

            <p>
              <strong>Teléfono:</strong>{" "}
              {solicitud.cliente?.telefono ||
                "No disponible"}
            </p>

            <p>
              <strong>Paquete:</strong>{" "}
              {solicitud.paqueteId || "No indicado"}
            </p>

            <p>
              <strong>Fecha del evento:</strong>{" "}
              {solicitud.fechaEvento || "No indicada"}
            </p>

            <p>
              <strong>Ubicación:</strong>{" "}
              {solicitud.ubicacion || "No indicada"}
            </p>

            <p>
              <strong>Presupuesto:</strong> ${presupuesto}
            </p>

            <p>
              <strong>Estado:</strong>{" "}
              {solicitud.estado || "Sin estado"}
            </p>

            <div className="d-flex flex-column flex-sm-row gap-2 mt-3">
              <Link
                to="/solicitudes"
                className="btn btn-outline-secondary flex-grow-1"
              >
                <i className="bi bi-arrow-left me-1"></i>
                Cancelar
              </Link>

              <button
                type="button"
                className="btn btn-danger flex-grow-1"
                onClick={confirmarEliminacion}
                disabled={eliminando}
              >
                {eliminando ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      aria-hidden="true"
                    ></span>
                    Eliminando...
                  </>
                ) : (
                  <>
                    <i className="bi bi-trash me-1"></i>
                    Confirmar eliminación
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default EliminarSolicitud;