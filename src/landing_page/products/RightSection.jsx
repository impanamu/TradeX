
function RightSection({ imageURL, productName, productDesription, learnMore }) {
  return (
    <div className="container mt-1">
      <div className="row align-items-center">
        <div className="col-6 p-5">
          <h1>{productName}</h1>
          <p>{productDesription}</p>

          <div>
            <a href={learnMore}>Learn More</a>
          </div>
        </div>

        <div className="col-6 p-5">
          <img src={imageURL} className="img-fluid" alt={productName} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
