import { useState } from "react";
import { useNavigate } from "react-router-dom";

import SolicitudForm from "../components/SolicitudForm";
import { crearSolicitud } from "../services/solicitudesApi";

function AgregarSolicitud() {
  const navigate = useNavigate();

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const guardarSolicitud = async (solicitud) => {
    setCargando(true);
    setError("");

    try {
      await crearSolicitud(solicitud);

      alert("¡Solicitud creada correctamente!");

      navigate("/solicitudes");
    } catch (error) {
      setError(
        error.message || "No fue posible crear la solicitud."
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="container py-5">
      <div className="mx-auto" style={{ maxWidth: "850px" }}>
        <div className="mb-4">
          <h1 className="fw-bold">Agregar solicitud</h1>

          <p className="text-muted">
            Registra una nueva solicitud de presupuesto fotográfico.
          </p>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <SolicitudForm
          onSubmit={guardarSolicitud}
          textoBoton="Crear solicitud"
          cargando={cargando}
        />
      </div>
    </main>
  );
}

export default AgregarSolicitud;