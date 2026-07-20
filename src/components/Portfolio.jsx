import { useState } from "react";

import GalleryModal from "./GalleryModal";

function Portfolio() {
  const projects = [
    {
      title: "Matrimonio",
      category: "Matrimonios",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      description:
        "Cobertura completa de matrimonios, ceremonias y celebraciones.",
      gallery: [
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1400&q=85",
      ],
    },
    {
      title: "Retrato profesional",
      category: "Retratos",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
      description:
        "Sesiones individuales con dirección e iluminación profesional.",
      gallery: [
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1400&q=85",
      ],
    },
    {
      title: "Fotografía corporativa",
      category: "Corporativa",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
      description:
        "Contenido profesional para empresas, equipos y marcas.",
      gallery: [
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85",
      ],
    },
  ];

  const [selectedProject, setSelectedProject] =
    useState(projects[0]);

  return (
    <section
      id="portfolio"
      className="container py-5"
    >
      <div className="text-center mb-5">
        <h2 className="fw-bold">
          Nuestro portafolio
        </h2>

        <p className="text-muted">
          Revisa algunos de nuestros trabajos fotográficos.
        </p>
      </div>

      <div className="row g-4">
        {projects.map((project) => (
          <div
            className="col-md-4"
            key={project.title}
          >
            <article className="card shadow h-100">
              <img
                src={project.image}
                className="card-img-top portfolio-img"
                alt={project.title}
              />

              <div className="card-body d-flex flex-column">
                <span className="badge text-bg-warning align-self-start mb-3">
                  {project.category}
                </span>

                <h5 className="card-title fw-bold">
                  {project.title}
                </h5>

                <p className="card-text text-muted">
                  {project.description}
                </p>

                <button
                  type="button"
                  className="btn btn-dark mt-auto"
                  data-bs-toggle="modal"
                  data-bs-target="#galleryModal"
                  onClick={() =>
                    setSelectedProject(project)
                  }
                >
                  <i className="bi bi-images me-2"></i>
                  Ver galería completa
                </button>
              </div>
            </article>
          </div>
        ))}
      </div>

      <GalleryModal project={selectedProject} />
    </section>
  );
}

export default Portfolio;