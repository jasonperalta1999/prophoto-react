const API_URL = "https://apiclases.inacode.cl/fotografia";

/*
  Procesa la respuesta de la API.
  Si ocurre un error, genera un mensaje entendible.
*/
async function procesarRespuesta(response) {
  let resultado;

  try {
    resultado = await response.json();
  } catch {
    resultado = null;
  }

  if (!response.ok) {
    const mensaje =
      resultado?.mensaje ||
      `Error en la solicitud. Código: ${response.status}`;

    throw new Error(mensaje);
  }

  return resultado;
}

/*
  GET: obtiene todas las solicitudes.
*/
export async function obtenerSolicitudes() {
  const response = await fetch(API_URL);
  const resultado = await procesarRespuesta(response);

  return Array.isArray(resultado?.datos) ? resultado.datos : [];
}

/*
  GET por ID: obtiene una solicitud específica.
*/
export async function obtenerSolicitudPorId(id) {
  if (!id) {
    throw new Error("El ID de la solicitud es obligatorio.");
  }

  const response = await fetch(`${API_URL}/${id}`);
  const resultado = await procesarRespuesta(response);

  return resultado?.datos ?? resultado;
}

/*
  POST: crea una nueva solicitud.
*/
export async function crearSolicitud(solicitud) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(solicitud),
  });

  return procesarRespuesta(response);
}

/*
  PUT: actualiza una solicitud existente.
*/
export async function actualizarSolicitud(id, solicitud) {
  if (!id) {
    throw new Error("El ID de la solicitud es obligatorio.");
  }

  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(solicitud),
  });

  return procesarRespuesta(response);
}

/*
  DELETE: elimina una solicitud.
*/
export async function eliminarSolicitud(id) {
  if (!id) {
    throw new Error("El ID de la solicitud es obligatorio.");
  }

  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  return procesarRespuesta(response);
}