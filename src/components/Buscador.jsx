function Buscador({ valor, onChange }) {
  return (
    <div className="mb-4">
      <label htmlFor="busqueda" className="form-label fw-semibold">
        Buscar solicitudes
      </label>

      <div className="input-group">
        <span className="input-group-text">
          <i className="bi bi-search"></i>
        </span>

        <input
          type="search"
          id="busqueda"
          className="form-control"
          placeholder="Buscar por cliente, correo, ubicación o estado..."
          value={valor}
          onChange={(evento) => onChange(evento.target.value)}
        />
      </div>
    </div>
  );
}

export default Buscador;