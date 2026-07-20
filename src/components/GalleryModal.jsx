function GalleryModal({ project }) {

    return (

        <div
            className="modal fade"
            id="galleryModal"
            tabIndex="-1"
            aria-hidden="true"
        >

            <div className="modal-dialog modal-lg modal-dialog-centered">

                <div className="modal-content">

                    <div className="modal-header">

                        <h5 className="modal-title">

                            {project.title}

                        </h5>

                        <button
                            className="btn-close"
                            data-bs-dismiss="modal"
                        ></button>

                    </div>

                    <div className="modal-body">

                        <img
                            src={project.image}
                            className="img-fluid rounded mb-3"
                            alt={project.title}
                        />

                        <p>{project.description}</p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default GalleryModal;