
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCirclePlus,
  faUser,
  faChartColumn,
  faCreditCard,
  faCircle,
  faCoins,
} from "@fortawesome/free-solid-svg-icons";

function CreateTicket() {
  const linkStyle = {
    textDecoration: "none",
    color: "#387ed1",
    fontSize: "14px",
  };

  return (
    <div className="container">
      <div className="row px-4 py-5 mt-4 mb-5">

        <h1 className="fs-2 mb-4">
          To create a ticket, select a relevant topic
        </h1>

        {/* Account Opening */}
        <div className="col-md-4 col-12 p-3">
          <h4 className="fs-5 mb-4">
            <FontAwesomeIcon icon={faCirclePlus} className="me-2" />
            Account Opening
          </h4>

          <div className="d-flex flex-column gap-2">
            <a href="#" style={linkStyle}>Online Account Opening</a>
            <a href="#" style={linkStyle}>Offline Account Opening</a>
            <a href="#" style={linkStyle}>
              Company, Partnership and HUF Account Opening
            </a>
            <a href="#" style={linkStyle}>NRI Account Opening</a>
            <a href="#" style={linkStyle}>Charges at Zerodha</a>
            <a href="#" style={linkStyle}>Zerodha IDFC FIRST Bank 3-in-1 Account</a>
            <a href="#" style={linkStyle}>Getting Started</a>
          </div>
        </div>

        {/* Your Zerodha Account */}
        <div className="col-md-4 col-12 p-3">
          <h4 className="fs-5 mb-4">
            <FontAwesomeIcon icon={faUser} className="me-2" />
            Your Zerodha Account
          </h4>

          <div className="d-flex flex-column gap-2">
            <a href="#" style={linkStyle}>Login Credentials</a>
            <a href="#" style={linkStyle}>Account Modification and Segment Addition</a>
            <a href="#" style={linkStyle}>DP ID and bank details</a>
            <a href="#" style={linkStyle}>Your Profile</a>
            <a href="#" style={linkStyle}>Transfer and conversion of shares</a>
          </div>
        </div>

        {/* Trading */}
        <div className="col-md-4 col-12 p-3">
          <h4 className="fs-5 mb-4">
            <FontAwesomeIcon icon={faChartColumn} className="me-2" />
            Trading
          </h4>

          <div className="d-flex flex-column gap-2">
            <a href="#" style={linkStyle}>Margins, leverage, Product and Order types</a>
            <a href="#" style={linkStyle}>Kite Web and Mobile</a>
            <a href="#" style={linkStyle}>Trading FAQs</a>
            <a href="#" style={linkStyle}>Corporate Actions</a>
            <a href="#" style={linkStyle}>Sentinel</a>
            <a href="#" style={linkStyle}>Kite API</a>
            <a href="#" style={linkStyle}>Pi and other platforms</a>
            <a href="#" style={linkStyle}>Stockreports+</a>
            <a href="#" style={linkStyle}>GTT</a>
          </div>
        </div>

        {/* Funds */}
        <div className="col-md-4 col-12 p-3 mt-4">
          <h4 className="fs-5 mb-4">
            <FontAwesomeIcon icon={faCreditCard} className="me-2" />
            Funds
          </h4>

          <div className="d-flex flex-column gap-2">
            <a href="#" style={linkStyle}>Adding Funds</a>
            <a href="#" style={linkStyle}>Fund Withdrawal</a>
            <a href="#" style={linkStyle}>eMandates</a>
            <a href="#" style={linkStyle}>Adding Bank Accounts</a>
          </div>
        </div>

        {/* Console */}
        <div className="col-md-4 col-12 p-3 mt-4">
          <h4 className="fs-5 mb-4">
            <FontAwesomeIcon icon={faCircle} className="me-2" />
            Console
          </h4>

          <div className="d-flex flex-column gap-2">
            <a href="#" style={linkStyle}>Reports</a>
            <a href="#" style={linkStyle}>Ledger</a>
            <a href="#" style={linkStyle}>Portfolio</a>
            <a href="#" style={linkStyle}>60 Day Challenge</a>
            <a href="#" style={linkStyle}>IPO</a>
            <a href="#" style={linkStyle}>Referral Program</a>
          </div>
        </div>

        {/* Coin */}
        <div className="col-md-4 col-12 p-3 mt-4">
          <h4 className="fs-5 mb-4">
            <FontAwesomeIcon icon={faCoins} className="me-2" />
            Coin
          </h4>

          <div className="d-flex flex-column gap-2">
            <a href="#" style={linkStyle}>Understanding Mutual Funds</a>
            <a href="#" style={linkStyle}>About Coin</a>
            <a href="#" style={linkStyle}>Buying and Selling through Coin</a>
            <a href="#" style={linkStyle}>Starting an SIP</a>
            <a href="#" style={linkStyle}>Managing your Portfolio</a>
            <a href="#" style={linkStyle}>Coin App</a>
            <a href="#" style={linkStyle}>Moving to Coin</a>
            <a href="#" style={linkStyle}>Government Securities</a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CreateTicket;
