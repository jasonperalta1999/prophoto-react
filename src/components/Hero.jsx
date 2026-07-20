function Hero() {

    const heroImage =
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80";

    return (

        <section
            id="inicio"
            className="text-white d-flex align-items-center"
            style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url(${heroImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight:"95vh",
                backgroundAttachment:"fixed"
            }}
        >

            <div className="container text-center">

                <h1 className="display-3 fw-bold">

                    Capturamos momentos inolvidables

                </h1>

                <p className="lead my-4">

                    Fotografía profesional para matrimonios,
                    retratos, eventos y empresas.

                </p>

                <a
                    href="#portfolio"
                    className="btn btn-gold btn-lg px-5"
                >
                    <i className="bi bi-images"></i>
                    Ver Portafolio
                </a>

            </div>

        </section>

    );

}

export default Hero;