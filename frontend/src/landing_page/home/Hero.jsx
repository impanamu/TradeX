function Hero() {
    return (
        <div className="container py-5 mb-5">
            <div className="row text-center justify-content-center">

                <div className="col-12">
                    <img
                        src="/media/images/homeHero.png"
                        alt="Hero Image"
                        className="img-fluid mb-5"
                    />
                </div>

                <div className="col-12">
                    <h1
                        className="mt-4 mb-4"
                        style={{ color: "black", fontSize: "2rem" }}
                    >
                        Invest in everything
                    </h1>

                    <p className="fs-6 mb-4">
                        Online platform to invest in stocks, derivatives,
                        mutual funds, and more
                    </p>

                    <button
                        className="btn btn-primary fs-6 px-4 py-2 mb-5"
                    >
                        Signup Now
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Hero;