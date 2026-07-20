function Packages() {

    const plans = [

        {
            name: "Básico",
            price: "$99.990",
            features: [
                "1 hora de sesión",
                "20 fotografías editadas",
                "Entrega digital"
            ]
        },

        {
            name: "Premium",
            price: "$199.990",
            features: [
                "3 horas de sesión",
                "60 fotografías editadas",
                "Álbum digital"
            ]
        },

        {
            name: "Gold",
            price: "$349.990",
            features: [
                "Cobertura completa",
                "120 fotografías",
                "Álbum Premium"
            ]
        }

    ];

    return (

        <section id="packages" className="container py-5">

            <h2 className="text-center fw-bold mb-5">

                Nuestros Paquetes

            </h2>

            <div className="row g-4">

                {

                    plans.map((plan, index) => (

                        <div className="col-md-4" key={index}>

                            <div className="card h-100 shadow text-center">

                                <div className="card-body">

                                    <h3>
                                        <i className="bi bi-star-fill text-warning"></i>
                                        {" "}
                                        {plan.name}

                                    </h3>

                                    <h4 className="text-warning my-3">

                                        {plan.price}

                                    </h4>

                                    <ul className="list-group list-group-flush mb-4">

                                        {

                                            plan.features.map((item, i) => (

                                                <li
                                                    key={i}
                                                    className="list-group-item"
                                                >

                                                    {item}

                                                </li>

                                            ))

                                        }

                                    </ul>

                                    <button className="btn btn-dark">

                                        Solicitar

                                    </button>

                                </div>

                            </div>

                        </div>

                    ))

                }

            </div>

        </section>

    );

}

export default Packages;