
import React, { useEffect, useState } from "react";
import axios from "axios";

import { VerticalGraph } from "./VerticalGraph";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch holdings from backend
  useEffect(() => {
    const fetchHoldings = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3002/allHoldings"
        );

        setAllHoldings(response.data);
      } catch (err) {
        console.error("Error fetching holdings:", err);
        setError("Unable to fetch holdings. Please check the backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchHoldings();
  }, []);

  // Show loading message
  if (loading) {
    return <h3>Loading holdings...</h3>;
  }

  // Show error message
  if (error) {
    return <p className="loss">{error}</p>;
  }

  // Calculate graph labels
  const labels = allHoldings.map((stock) => stock.name);

  // Prepare chart data
  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  // Calculate total investment
  const totalInvestment = allHoldings.reduce(
    (total, stock) => total + stock.avg * stock.qty,
    0
  );

  // Calculate current value
  const currentValue = allHoldings.reduce(
    (total, stock) => total + stock.price * stock.qty,
    0
  );

  // Calculate profit/loss
  const profitLoss = currentValue - totalInvestment;

  const profitPercentage =
    totalInvestment > 0
      ? (profitLoss / totalInvestment) * 100
      : 0;

  return (
    <>
      <h3 className="title">
        Holdings ({allHoldings.length})
      </h3>

      {/* Holdings Table */}
      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>

          <tbody>
            {allHoldings.map((stock) => {
              const curValue = stock.price * stock.qty;
              const investment = stock.avg * stock.qty;
              const profit = curValue - investment;

              const profClass = profit >= 0 ? "profit" : "loss";

              const dayValue = parseFloat(stock.day);
              const dayClass = dayValue >= 0 ? "profit" : "loss";

              return (
                <tr key={stock._id}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>

                  <td className={profClass}>
                    {profit.toFixed(2)}
                  </td>

                  <td className={profClass}>
                    {stock.net}
                  </td>

                  <td className={dayClass}>
                    {stock.day}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Holdings Summary */}
      <div className="row">
        <div className="col">
          <h5>
            {totalInvestment.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </h5>
          <p>Total investment</p>
        </div>

        <div className="col">
          <h5>
            {currentValue.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </h5>
          <p>Current value</p>
        </div>

        <div className="col">
          <h5 className={profitLoss >= 0 ? "profit" : "loss"}>
            {profitLoss.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
            {" "}({profitPercentage.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>
      </div>

      {/* Holdings Graph */}
      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
