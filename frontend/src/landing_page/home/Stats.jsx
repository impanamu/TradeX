
function Stats() {
    return (
        <div className="container py-4">
            <div className="row align-items-center p-4">

                {/* Left Section */}
                <div className="col-6 p-4">

                    <h1 className="fs-2 mb-4">
                        Trust with confidence
                    </h1>

                    <h2 className="fs-4 mb-3">
                        Customer-first always
                    </h2>

                    <p className="text-muted mb-4">
                        That's why 1.3+ crore customers trust Zerodha with ₹3.5+ lakh crores
                        worth of equity investments.
                    </p>

                    <h2 className="fs-4 mb-3">
                        No spam or gimmicks
                    </h2>

                    <p className="text-muted mb-4">
                        No gimmicks, spam, "gamification", or annoying push notifications.
                        High quality apps that you use at your pace, the way you like.
                    </p>

                    <h2 className="fs-4 mb-3">
                        The Zerodha universe
                    </h2>

                    <p className="text-muted mb-4">
                        Not just an app, but a whole ecosystem. Our investments in 30+
                        fintech startups offer you tailored services specific to your needs.
                    </p>

                    <h2 className="fs-4 mb-3">
                        Do better with money
                    </h2>

                    <p className="text-muted mb-0">
                        With initiatives like Nudge and Kill Switch, we don't just
                        facilitate transactions, but actively help you do better with your money.
                    </p>

                </div>

                {/* Right Section */}
                <div className="col-6 p-4 text-center">

                    <img
                        src="/media/images/ecosystem.png"
                        alt="Zerodha ecosystem"
                        className="img-fluid mb-4"
                        style={{ width: "90%" }}
                    />

                    <div className="d-flex justify-content-center gap-4">

                        <a
                            href="#"
                            className="text-decoration-none"
                        >
                            Explore our products →
                        </a>

                        <a
                            href="#"
                            className="text-decoration-none"
                        >
                            Try Kite demo →
                        </a>

                    </div>

                </div>

            </div>
        </div>
    );
}

export default Stats;
