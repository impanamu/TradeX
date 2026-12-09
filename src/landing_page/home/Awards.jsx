
function Awards() {
    return (
        <div className="container mt-3">
            <div className="row">

                <div className="col-6 p-5">
                    <img
                        src="/media/images/largestBroker.svg"
                        alt="Largest stock broker"
                        className="img-fluid"
                    />
                </div>

                <div className="col-6 p-5 mt-4">

                    <h1 style={{ fontSize: "2rem", fontWeight: "500", color: "#000" }}>
                        Largest stock broker in India
                    </h1>

                    <p className="mb-5">
                        2+ million Zerodha clients contribute to over 15% of all retail
                        order volumes in India daily by trading and investing in:
                    </p>

                    <div className="row">
                        <div className="col-6">
                            <ul>
                                <li><p>Futures and Options</p></li>
                                <li><p>Commodity derivatives</p></li>
                                <li><p>Currency derivatives</p></li>
                            </ul>
                        </div>

                        <div className="col-6">
                            <ul>
                                <li><p>Stocks & IPOs</p></li>
                                <li><p>Direct mutual funds</p></li>
                                <li><p>Bonds and Govt. Securities</p></li>
                            </ul>
                        </div>
                    </div>

                    <img
                        src="/media/images/pressLogos.png"
                        alt="Press logos"
                        style={{ width: "90%" }}
                    />

                </div>
            </div>
        </div>
    );
}

export default Awards;
