# 📸 ProPhoto

ProPhoto es una aplicación web desarrollada con React y Bootstrap para la gestión de solicitudes de servicios fotográficos.

El proyecto incluye una Landing Page responsiva y un módulo CRUD conectado a una API externa.

## Funcionalidades

### Landing Page

- Navbar responsivo con menú hamburguesa.
- Hero principal con llamado a la acción.
- Portafolio de trabajos fotográficos.
- Modal para visualizar proyectos.
- Sección de paquetes.
- Acordeón de preguntas frecuentes.
- Formulario de solicitud de presupuesto.
- Footer informativo.

### Gestión de solicitudes

- Obtener solicitudes desde la API.
- Crear nuevas solicitudes.
- Buscar solicitudes.
- Editar solicitudes existentes.
- Eliminar solicitudes.
- Validación de formularios.
- Estados de carga y manejo de errores.
- Navegación mediante React Router.

## API utilizada

```text
https://apiclases.inacode.cl/fotografia
```

Operaciones implementadas:

```text
GET     /fotografia
GET     /fotografia/:id
POST    /fotografia
PUT     /fotografia/:id
DELETE  /fotografia/:id
```

## Estructura de una solicitud

```json
{
  "cliente": {
    "nombre": "Familia Reyes",
    "email": "reyes@correo.com",
    "telefono": "+56988889999"
  },
  "paqueteId": "premium",
  "fechaEvento": "2026-09-05",
  "ubicacion": "Parque Metropolitano",
  "presupuestoEstimado": 90000,
  "estado": "cotizando"
}
```

## Tecnologías utilizadas

- React
- JavaScript
- React Compiler
- Vite
- Bootstrap 5
- Bootstrap Icons
- React Router DOM
- Fetch API
- CSS
- Thunder Client
- Git y GitHub

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/jasonperalta1999/prophoto-react
```

Entrar a la carpeta:

```bash
cd Prophoto
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar el proyecto:

```bash
npm run dev
```

Crear la versión de producción:

```bash
npm run build
```

## Rutas de la aplicación

```text
/                         Landing Page
/solicitudes              Listar solicitudes
/solicitudes/agregar      Crear solicitud
/solicitudes/editar/:id   Editar solicitud
/solicitudes/eliminar/:id Eliminar solicitud