import { useState } from "react";

const formularioVacio = {
  nombre: "",
  email: "",
  telefono: "",
  paqueteId: "",
  fechaEvento: "",
  ubicacion: "",
  presupuestoEstimado: "",
  estado: "cotizando",
};

function crearEstadoInicial(datosIniciales) {
  if (!datosIniciales) {
    return { ...formularioVacio };
  }

  return {
    nombre: datosIniciales.cliente?.nombre || "",
    email: datosIniciales.cliente?.email || "",
    telefono: datosIniciales.cliente?.telefono || "",
    paqueteId: datosIniciales.paqueteId || "",
    fechaEvento: datosIniciales.fechaEvento || "",
    ubicacion: datosIniciales.ubicacion || "",
    presupuestoEstimado:
      datosIniciales.presupuestoEstimado?.toString() || "",
    estado: datosIniciales.estado || "cotizando",
  };
}

function SolicitudForm({
  datosIniciales = null,
  onSubmit,
  textoBoton = "Guardar solicitud",
  cargando = false,
}) {
  const [formulario, setFormulario] = useState(() =>
    crearEstadoInicial(datosIniciales)
  );

  const [error, setError] = useState("");

  const handleChange = (evento) => {
    const { name, value } = evento.target;

    setFormulario((formularioActual) => ({
      ...formularioActual,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (evento) => {
    evento.preventDefault();
    setError("");

    if (
      !formulario.nombre.trim() ||
      !formulario.email.trim() ||
      !formulario.telefono.trim() ||
      !formulario.paqueteId ||
      !formulario.fechaEvento ||
      !formulario.ubicacion.trim() ||
      !formulario.presupuestoEstimado ||
      !formulario.estado
    ) {
      setError("Debes completar todos los campos.");
      return;
    }

    if (!formulario.email.includes("@")) {
      setError(
        "Ingresa un correo electrónico válido."
      );
      return;
    }

    const presupuesto = Number(
      formulario.presupuestoEstimado
    );

    if (
      Number.isNaN(presupuesto) ||
      presupuesto <= 0
    ) {
      setError(
        "El presupuesto debe ser un número mayor que cero."
      );
      return;
    }

    const solicitud = {
      cliente: {
        nombre: formulario.nombre.trim(),
        email: formulario.email.trim(),
        telefono: formulario.telefono.trim(),
      },
      paqueteId: formulario.paqueteId,
      fechaEvento: formulario.fechaEvento,
      ubicacion: formulario.ubicacion.trim(),
      presupuestoEstimado: presupuesto,
      estado: formulario.estado,
    };

    onSubmit(solicitud);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card border-0 shadow p-4"
    >
      {error && (
        <div
          className="alert alert-danger"
          role="alert"
        >
          {error}
        </div>
      )}

      <h4 className="mb-4">
        Datos del cliente
      </h4>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label
            htmlFor="nombre"
            className="form-label"
          >
            Nombre
          </label>

          <input
            type="text"
            id="nombre"
            name="nombre"
            className="form-control"
            value={formulario.nombre}
            onChange={handleChange}
            placeholder="Ejemplo: Familia Reyes"
          />
        </div>

        <div className="col-md-6 mb-3">
          <label
            htmlFor="email"
            className="form-label"
          >
            Correo electrónico
          </label>

          <input
            type="email"
            id="email"
            name="email"
            className="form-control"
            value={formulario.email}
            onChange={handleChange}
            placeholder="cliente@correo.cl"
          />
        </div>

        <div className="col-md-6 mb-3">
          <label
            htmlFor="telefono"
            className="form-label"
          >
            Teléfono
          </label>

          <input
            type="tel"
            id="telefono"
            name="telefono"
            className="form-control"
            value={formulario.telefono}
            onChange={handleChange}
            placeholder="+56912345678"
          />
        </div>

        <div className="col-md-6 mb-3">
          <label
            htmlFor="paqueteId"
            className="form-label"
          >
            Paquete
          </label>

          <select
            id="paqueteId"
            name="paqueteId"
            className="form-select"
            value={formulario.paqueteId}
            onChange={handleChange}
          >
            <option value="">
              Selecciona un paquete
            </option>

            <option value="basico">
              Básico
            </option>

            <option value="premium">
              Premium
            </option>

            <option value="gold">
              Gold
            </option>
          </select>
        </div>

        <div className="col-md-6 mb-3">
          <label
            htmlFor="fechaEvento"
            className="form-label"
          >
            Fecha del evento
          </label>

          <input
            type="date"
            id="fechaEvento"
            name="fechaEvento"
            className="form-control"
            value={formulario.fechaEvento}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label
            htmlFor="ubicacion"
            className="form-label"
          >
            Ubicación
          </label>

          <input
            type="text"
            id="ubicacion"
            name="ubicacion"
            className="form-control"
            value={formulario.ubicacion}
            onChange={handleChange}
            placeholder="Ejemplo: Parque Metropolitano"
          />
        </div>

        <div className="col-md-6 mb-3">
          <label
            htmlFor="presupuestoEstimado"
            className="form-label"
          >
            Presupuesto estimado
          </label>

          <input
            type="number"
            id="presupuestoEstimado"
            name="presupuestoEstimado"
            className="form-control"
            value={formulario.presupuestoEstimado}
            onChange={handleChange}
            min="1"
            placeholder="Ejemplo: 90000"
          />
        </div>

        <div className="col-md-6 mb-4">
          <label
            htmlFor="estado"
            className="form-label"
          >
            Estado
          </label>

          <select
            id="estado"
            name="estado"
            className="form-select"
            value={formulario.estado}
            onChange={handleChange}
          >
            <option value="cotizando">
              Cotizando
            </option>

            <option value="confirmada">
              Confirmada
            </option>

            <option value="finalizada">
              Finalizada
            </option>

            <option value="cancelada">
              Cancelada
            </option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="btn btn-dark btn-lg"
        disabled={cargando}
      >
        {cargando
          ? "Guardando..."
          : textoBoton}
      </button>
    </form>
  );
}

export default SolicitudForm;