function FAQ() {

    return (

        <section className="container py-5">

            <h2 className="text-center fw-bold mb-5">

                Preguntas Frecuentes

            </h2>

            <div className="accordion" id="faq">

                <div className="accordion-item">

                    <h2 className="accordion-header">

                        <button
                            className="accordion-button"
                            data-bs-toggle="collapse"
                            data-bs-target="#q1"
                        >

                            ¿Con cuánto tiempo debo reservar?

                        </button>

                    </h2>

                    <div
                        id="q1"
                        className="accordion-collapse collapse show"
                        data-bs-parent="#faq"
                    >

                        <div className="accordion-body">

                            Lo ideal es reservar con al menos dos semanas de anticipación.

                        </div>

                    </div>

                </div>

                <div className="accordion-item">

                    <h2 className="accordion-header">

                        <button
                            className="accordion-button collapsed"
                            data-bs-toggle="collapse"
                            data-bs-target="#q2"
                        >

                            ¿Entregan las fotografías editadas?

                        </button>

                    </h2>

                    <div
                        id="q2"
                        className="accordion-collapse collapse"
                        data-bs-parent="#faq"
                    >

                        <div className="accordion-body">

                            Sí, todas nuestras fotografías incluyen edición profesional.

                        </div>

                    </div>

                </div>

                <div className="accordion-item">

                    <h2 className="accordion-header">

                        <button
                            className="accordion-button collapsed"
                            data-bs-toggle="collapse"
                            data-bs-target="#q3"
                        >

                            ¿Realizan sesiones fuera de Santiago?

                        </button>

                    </h2>

                    <div
                        id="q3"
                        className="accordion-collapse collapse"
                        data-bs-parent="#faq"
                    >

                        <div className="accordion-body">

                            Sí. También realizamos sesiones en regiones previa coordinación.

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default FAQ;