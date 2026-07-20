import { useState } from "react";
import GalleryModal from "./GalleryModal";

function Portfolio() {

    const projects = [

        {

            title: "Matrimonio",

            image:
                "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",

            description:
                "Cobertura completa para matrimonios y ceremonias."

        },

        {

            title: "Retrato Profesional",

            image:
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",

            description:
                "Sesiones individuales con iluminación profesional."

        },

        {

            title: "Fotografía Corporativa",

            image:
                "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",

            description:
                "Fotografía para empresas y marcas."

        }

    ];

    const [selectedProject, setSelectedProject] = useState(projects[0]);

    return (

        <section
            id="portfolio"
            className="container py-5"
        >

            <h2 className="text-center fw-bold mb-5">

                Nuestro Portafolio

            </h2>

            <div className="row g-4">

                {

                    projects.map((project, index) => (

                        <div
                            className="col-md-4"
                            key={index}
                        >

                            <div className="card shadow h-100">

                                <img
                                    src={project.image}
                                    className="card-img-top portfolio-img"
                                    alt={project.title}
                                />

                                <div className="card-body">

                                    <h5>

                                        {project.title}

                                    </h5>

                                    <p>

                                        {project.description}

                                    </p>

                                    <button

                                        className="btn btn-dark"

                                        data-bs-toggle="modal"

                                        data-bs-target="#galleryModal"

                                        onClick={() =>
                                            setSelectedProject(project)
                                        }

                                    >

                                        Ver más

                                    </button>

                                </div>

                            </div>

                        </div>

                    ))

                }

            </div>

            <GalleryModal project={selectedProject} />

        </section>

    );

}

export default Portfolio;