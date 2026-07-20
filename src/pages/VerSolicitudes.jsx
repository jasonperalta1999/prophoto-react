import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Buscador from "../components/Buscador";
import SolicitudCard from "../components/SolicitudCard";
import { obtenerSolicitudes } from "../services/solicitudesApi";

function filtrarSolicitudesValidas(datos) {
  return datos.filter(
    (solicitud) =>
      solicitud &&
      solicitud._id &&
      solicitud.cliente &&
      typeof solicitud.cliente === "object" &&
      typeof solicitud.cliente.nombre === "string" &&
      typeof solicitud.cliente.email === "string" &&
      typeof solicitud.cliente.telefono === "string" &&
      typeof solicitud.paqueteId === "string" &&
      typeof solicitud.fechaEvento === "string" &&
      typeof solicitud.ubicacion === "string" &&
      solicitud.presupuestoEstimado !== undefined &&
      solicitud.presupuestoEstimado !== null &&
      typeof solicitud.estado === "string"
  );
}

function VerSolicitudes() {
  const [solicitudes, setSolicitudes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  /*
    Carga inicial desde la API.

    El estado "cargando" ya comienza en true, por lo que no
    necesitamos actualizarlo de forma sincrónica dentro del efecto.
  */
  useEffect(() => {
    let componenteActivo = true;

    const cargarInicial = async () => {
      try {
        const datos = await obtenerSolicitudes();

        if (componenteActivo) {
          setSolicitudes(filtrarSolicitudesValidas(datos));
        }
      } catch (errorCapturado) {
        if (componenteActivo) {
          setError(
            errorCapturado.message ||
              "No fue posible obtener las solicitudes."
          );
        }
      } finally {
        if (componenteActivo) {
          setCargando(false);
        }
      }
    };

    cargarInicial();

    return () => {
      componenteActivo = false;
    };
  }, []);

  /*
    Esta función se ejecuta desde el botón Reintentar.
    Como responde a un evento del usuario, puede actualizar
    inmediatamente los estados de carga y error.
  */
  const recargarSolicitudes = async () => {
    setCargando(true);
    setError("");

    try {
      const datos = await obtenerSolicitudes();

      setSolicitudes(filtrarSolicitudesValidas(datos));
    } catch (errorCapturado) {
      setError(
        errorCapturado.message ||
          "No fue posible obtener las solicitudes."
      );
    } finally {
      setCargando(false);
    }
  };

  const textoBusqueda = busqueda.trim().toLowerCase();

  const solicitudesFiltradas = solicitudes.filter(
    (solicitud) => {
      if (!textoBusqueda) {
        return true;
      }

      const campos = [
        solicitud.cliente?.nombre,
        solicitud.cliente?.email,
        solicitud.cliente?.telefono,
        solicitud.paqueteId,
        solicitud.fechaEvento,
        solicitud.ubicacion,
        solicitud.estado,
        solicitud.presupuestoEstimado,
      ];

      return campos.some((campo) =>
        String(campo || "")
          .toLowerCase()
          .includes(textoBusqueda)
      );
    }
  );

  return (
    <main className="container py-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h1 className="fw-bold mb-1">
            Solicitudes de presupuesto
          </h1>

          <p className="text-muted mb-0">
            Administración de solicitudes de ProPhoto.
          </p>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <Link
            to="/"
            className="btn btn-outline-secondary"
          >
            <i className="bi bi-house me-1"></i>
            Volver a la landing
          </Link>

          <Link
            to="/solicitudes/agregar"
            className="btn btn-dark"
          >
            <i className="bi bi-plus-circle me-1"></i>
            Nueva solicitud
          </Link>
        </div>
      </div>

      <Buscador
        valor={busqueda}
        onChange={setBusqueda}
      />

      {error && (
        <div className="alert alert-danger" role="alert">
          <span>{error}</span>

          <button
            type="button"
            className="btn btn-sm btn-danger ms-3"
            onClick={recargarSolicitudes}
          >
            Reintentar
          </button>
        </div>
      )}

      {cargando && (
        <div className="text-center py-5">
          <div
            className="spinner-border text-dark"
            role="status"
          >
            <span className="visually-hidden">
              Cargando solicitudes...
            </span>
          </div>

          <p className="mt-3">
            Cargando solicitudes...
          </p>
        </div>
      )}

      {!cargando && !error && (
        <>
          <p className="text-muted">
            Registros encontrados:{" "}
            <strong>
              {solicitudesFiltradas.length}
            </strong>
          </p>

          {solicitudesFiltradas.length === 0 ? (
            <div className="alert alert-info text-center">
              {busqueda
                ? "No se encontraron solicitudes que coincidan con la búsqueda."
                : "Actualmente no existen solicitudes válidas de ProPhoto."}
            </div>
          ) : (
            <div className="row g-4">
              {solicitudesFiltradas.map(
                (solicitud) => (
                  <SolicitudCard
                    key={solicitud._id}
                    solicitud={solicitud}
                  />
                )
              )}
            </div>
          )}
        </>
      )}
    </main>
  );
}

export default VerSolicitudes;