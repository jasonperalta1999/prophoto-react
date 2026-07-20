import { useState } from "react";

import { crearSolicitud } from "../services/solicitudesApi";

const formularioInicial = {
  nombre: "",
  email: "",
  telefono: "",
  paqueteId: "",
  fechaEvento: "",
  ubicacion: "",
  presupuestoEstimado: "",
};

function ContactForm() {
  const [formulario, setFormulario] = useState(formularioInicial);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  const handleChange = (evento) => {
    const { name, value } = evento.target;

    setFormulario({
      ...formulario,
      [name]: value,
    });

    setError("");
    setMensajeExito("");
  };

  const handleSubmit = async (evento) => {
    evento.preventDefault();

    setError("");
    setMensajeExito("");

    if (
      !formulario.nombre.trim() ||
      !formulario.email.trim() ||
      !formulario.telefono.trim() ||
      !formulario.paqueteId ||
      !formulario.fechaEvento ||
      !formulario.ubicacion.trim() ||
      !formulario.presupuestoEstimado
    ) {
      setError("Debes completar todos los campos.");
      return;
    }

    if (!formulario.email.includes("@")) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }

    const presupuesto = Number(formulario.presupuestoEstimado);

    if (Number.isNaN(presupuesto) || presupuesto <= 0) {
      setError("El presupuesto debe ser mayor que cero.");
      return;
    }

    const nuevaSolicitud = {
      cliente: {
        nombre: formulario.nombre.trim(),
        email: formulario.email.trim(),
        telefono: formulario.telefono.trim(),
      },
      paqueteId: formulario.paqueteId,
      fechaEvento: formulario.fechaEvento,
      ubicacion: formulario.ubicacion.trim(),
      presupuestoEstimado: presupuesto,
      estado: "cotizando",
    };

    setCargando(true);

    try {
      await crearSolicitud(nuevaSolicitud);

      setMensajeExito(
        "¡Solicitud enviada correctamente! Nos contactaremos contigo."
      );

      setFormulario(formularioInicial);
    } catch (error) {
      setError(
        error.message ||
          "No fue posible enviar la solicitud. Inténtalo nuevamente."
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <section id="contact" className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">
          Solicita tu presupuesto
        </h2>

        <p className="text-muted">
          Cuéntanos los detalles de tu evento y prepararemos una propuesta.
        </p>
      </div>

      <form
        className="card border-0 shadow p-4 mx-auto"
        style={{ maxWidth: "850px" }}
        onSubmit={handleSubmit}
      >
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {mensajeExito && (
          <div className="alert alert-success" role="alert">
            {mensajeExito}
          </div>
        )}

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="nombreContacto" className="form-label">
              Nombre
            </label>

            <input
              type="text"
              id="nombreContacto"
              name="nombre"
              className="form-control"
              value={formulario.nombre}
              onChange={handleChange}
              placeholder="Ejemplo: Familia Reyes"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label htmlFor="emailContacto" className="form-label">
              Correo electrónico
            </label>

            <input
              type="email"
              id="emailContacto"
              name="email"
              className="form-control"
              value={formulario.email}
              onChange={handleChange}
              placeholder="cliente@correo.cl"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label htmlFor="telefonoContacto" className="form-label">
              Teléfono
            </label>

            <input
              type="tel"
              id="telefonoContacto"
              name="telefono"
              className="form-control"
              value={formulario.telefono}
              onChange={handleChange}
              placeholder="+56912345678"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label htmlFor="paqueteContacto" className="form-label">
              Paquete
            </label>

            <select
              id="paqueteContacto"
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
            <label htmlFor="fechaContacto" className="form-label">
              Fecha del evento
            </label>

            <input
              type="date"
              id="fechaContacto"
              name="fechaEvento"
              className="form-control"
              value={formulario.fechaEvento}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label htmlFor="ubicacionContacto" className="form-label">
              Ubicación
            </label>

            <input
              type="text"
              id="ubicacionContacto"
              name="ubicacion"
              className="form-control"
              value={formulario.ubicacion}
              onChange={handleChange}
              placeholder="Ejemplo: Espacio Riesco"
            />
          </div>

          <div className="col-12 mb-4">
            <label htmlFor="presupuestoContacto" className="form-label">
              Presupuesto estimado
            </label>

            <input
              type="number"
              id="presupuestoContacto"
              name="presupuestoEstimado"
              className="form-control"
              value={formulario.presupuestoEstimado}
              onChange={handleChange}
              min="1"
              placeholder="Ejemplo: 150000"
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-gold btn-lg w-100"
          disabled={cargando}
        >
          {cargando ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                aria-hidden="true"
              ></span>

              Enviando solicitud...
            </>
          ) : (
            <>
              <i className="bi bi-send me-2"></i>
              Solicitar presupuesto
            </>
          )}
        </button>
      </form>
    </section>
  );
}

export default ContactForm;