
import React, { useState, useContext } from "react";
import axios from "axios";

import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid, mode = "BUY" }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const generalContext = useContext(GeneralContext);

  const handleOrderClick = async () => {
    if (
      !Number.isInteger(stockQuantity) ||
      stockQuantity <= 0 ||
      !Number.isFinite(stockPrice) ||
      stockPrice <= 0
    ) {
      alert("Please enter a valid quantity and price.");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await axios.post(
        "http://localhost:3002/newOrder",
        {
          name: uid,
          qty: stockQuantity,
          price: stockPrice,
          mode: mode,
        }
      );

      console.log("Order placed:", response.data);

      alert(`${mode} order placed successfully!`);

      generalContext.closeBuyWindow();
    } catch (error) {
      console.error("Error placing order:", error);

      alert(
        error.response?.data?.message ||
        "Unable to place order. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelClick = () => {
    generalContext.closeBuyWindow();
  };

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <h3>{mode} {uid}</h3>

        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              step="1"
              value={stockQuantity}
              onChange={(e) =>
                setStockQuantity(Number(e.target.value))
              }
            />
          </fieldset>

          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              min="0.01"
              step="0.05"
              value={stockPrice}
              onChange={(e) =>
                setStockPrice(Number(e.target.value))
              }
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹140.65</span>

        <div>
          <button
            type="button"
            className={
              mode === "BUY"
                ? "btn btn-blue"
                : "btn btn-red"
            }
            onClick={handleOrderClick}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Processing..." : mode}
          </button>

          <button
            type="button"
            className="btn btn-grey"
            onClick={handleCancelClick}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
