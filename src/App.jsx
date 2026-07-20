import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Home from "./pages/Home";
import VerSolicitudes from "./pages/VerSolicitudes";
import AgregarSolicitud from "./pages/AgregarSolicitud";
import EditarSolicitud from "./pages/EditarSolicitud";
import EliminarSolicitud from "./pages/EliminarSolicitud";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/solicitudes"
        element={<VerSolicitudes />}
      />

      <Route
        path="/solicitudes/agregar"
        element={<AgregarSolicitud />}
      />

      <Route
        path="/solicitudes/editar/:id"
        element={<EditarSolicitud />}
      />

      <Route
        path="/solicitudes/eliminar/:id"
        element={<EliminarSolicitud />}
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;