
function Hero() {
  return (
    <div className="container">

      {/* Pricing Heading */}
      <div className="row py-5 mt-5 border-bottom text-center">
        <h1>Pricing</h1>
        <h3 className="text-muted mt-3 fs-5">
          Free equity investments and flat ₹20 intraday and F&O trades
        </h3>
      </div>

      {/* Pricing Sections */}
      <div className="row py-5 mt-4 text-center">

        <div className="col-md-4 col-12 p-4">
          <img
            src="/media/images/pricingEquity.svg"
            className="img-fluid mb-3"
            alt="Equity delivery"
          />
          <h2 className="fs-3">Free equity delivery</h2>
          <p className="text-muted">
            All equity delivery investments (NSE, BSE), are absolutely free,
            ₹0 brokerage.
          </p>
        </div>

        <div className="col-md-4 col-12 p-4">
          <img
            src="/media/images/intradayTrades.svg"
            className="img-fluid mb-3"
            alt="Intraday trades"
          />
          <h2 className="fs-3">Intraday and F&O trades</h2>
          <p className="text-muted">
            Flat ₹20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades.
          </p>
        </div>

        <div className="col-md-4 col-12 p-4">
          <img
            src="/media/images/pricingEquity.svg"
            className="img-fluid mb-3"
            alt="Direct mutual funds"
          />
          <h2 className="fs-3">Free direct MF</h2>
          <p className="text-muted">
            All direct mutual fund investments are absolutely free, with
            ₹0 commissions and DP charges.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Hero;
