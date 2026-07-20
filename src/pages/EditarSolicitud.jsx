import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import SolicitudForm from "../components/SolicitudForm";

import {
  actualizarSolicitud,
  obtenerSolicitudPorId,
} from "../services/solicitudesApi";

function EditarSolicitud() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [solicitud, setSolicitud] = useState(null);
  const [cargandoDatos, setCargandoDatos] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarSolicitud = async () => {
      setCargandoDatos(true);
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
        setCargandoDatos(false);
      }
    };

    cargarSolicitud();
  }, [id]);

  const guardarCambios = async (solicitudActualizada) => {
    setGuardando(true);
    setError("");

    try {
      await actualizarSolicitud(id, solicitudActualizada);

      alert("¡Solicitud actualizada correctamente!");

      navigate("/solicitudes");
    } catch (error) {
      setError(
        error.message ||
          "No fue posible actualizar la solicitud."
      );
    } finally {
      setGuardando(false);
    }
  };

  return (
    <main className="container py-5">
      <div className="mx-auto" style={{ maxWidth: "850px" }}>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div>
            <h1 className="fw-bold mb-1">
              Editar solicitud
            </h1>

            <p className="text-muted mb-0">
              Modifica los datos de la solicitud seleccionada.
            </p>
          </div>

          <Link
            to="/solicitudes"
            className="btn btn-outline-secondary"
          >
            <i className="bi bi-arrow-left me-1"></i>
            Volver al listado
          </Link>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {cargandoDatos && (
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

        {!cargandoDatos && solicitud && (
          <SolicitudForm
            datosIniciales={solicitud}
            onSubmit={guardarCambios}
            textoBoton="Guardar cambios"
            cargando={guardando}
          />
        )}
      </div>
    </main>
  );
}

export default EditarSolicitud;