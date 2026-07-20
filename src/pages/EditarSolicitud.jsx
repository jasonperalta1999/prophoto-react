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

  /*
    Carga la solicitud seleccionada desde la API.

    Se utiliza una variable de control para evitar
    actualizar el estado si el componente ya se desmontó.
  */
  useEffect(() => {
    let componenteActivo = true;

    const cargarSolicitud = async () => {
      try {
        const datos = await obtenerSolicitudPorId(id);

        if (componenteActivo) {
          setSolicitud(datos);
        }
      } catch (errorCapturado) {
        if (componenteActivo) {
          setError(
            errorCapturado.message ||
              "No fue posible obtener la solicitud."
          );
        }
      } finally {
        if (componenteActivo) {
          setCargandoDatos(false);
        }
      }
    };

    cargarSolicitud();

    return () => {
      componenteActivo = false;
    };
  }, [id]);

  /*
    Recibe los datos validados desde SolicitudForm
    y ejecuta el PUT para actualizar la solicitud.
  */
  const guardarCambios = async (solicitudActualizada) => {
    setGuardando(true);
    setError("");

    try {
      await actualizarSolicitud(
        id,
        solicitudActualizada
      );

      alert("¡Solicitud actualizada correctamente!");

      navigate("/solicitudes");
    } catch (errorCapturado) {
      setError(
        errorCapturado.message ||
          "No fue posible actualizar la solicitud."
      );
    } finally {
      setGuardando(false);
    }
  };

  return (
    <main className="container py-5">
      <div
        className="mx-auto"
        style={{ maxWidth: "850px" }}
      >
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
          <div
            className="alert alert-danger"
            role="alert"
          >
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
                Cargando solicitud...
              </span>
            </div>

            <p className="mt-3">
              Cargando solicitud...
            </p>
          </div>
        )}

        {!cargandoDatos && !error && solicitud && (
          <SolicitudForm
            key={solicitud._id}
            datosIniciales={solicitud}
            onSubmit={guardarCambios}
            textoBoton="Guardar cambios"
            cargando={guardando}
          />
        )}

        {!cargandoDatos && !error && !solicitud && (
          <div className="alert alert-warning text-center">
            No se encontró la solicitud seleccionada.
          </div>
        )}
      </div>
    </main>
  );
}

export default EditarSolicitud;