
function Hero() {
  return (
    <section
      className="container-fluid text-white"
      style={{ backgroundColor: "#387ed1", minHeight: "330px" }}
      id="supportHero"
    >
      <div className="container">

        {/* Top Section */}
        <div className="d-flex justify-content-between align-items-center py-4">
          <h4 className="fs-5">Support Portal</h4>
          <a href="#" className="text-white">
            Track Tickets
          </a>
        </div>

        {/* Main Section */}
        <div className="row mt-4 pb-5">

          {/* Search Section */}
          <div className="col-md-6 col-12 pe-md-5">
            <h1 className="fs-4 mb-3">
              Search for an answer or browse help topics
              <br />
              to create a ticket
            </h1>

            <input
              type="text"
              className="form-control p-3 mb-3"
              placeholder="Eg: how do I activate F&O, why is my order getting rejected..."
            />

            <div className="d-flex flex-wrap gap-3">
              <a href="#" className="text-white">Track account opening</a>
              <a href="#" className="text-white">Track segment activation</a>
              <a href="#" className="text-white">Intraday margins</a>
              <a href="#" className="text-white">Kite user manual</a>
            </div>
          </div>

          {/* Featured Section */}
          <div className="col-md-6 col-12 ps-md-5 mt-4 mt-md-0">
            <h2 className="fs-4 mb-2">Featured</h2>

            <ol className="ps-4">
              <li className="mb-2">
                <a href="#" className="text-white">
                  Current Takeovers and Delisting - January 2024
                </a>
              </li>

              <li>
                <a href="#" className="text-white">
                  Latest Intraday leverages - MIS & CO
                </a>
              </li>
            </ol>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
