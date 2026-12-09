
import React, { useEffect, useState } from "react";
import axios from "axios";

const Positions = () => {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch positions from backend
  useEffect(() => {
    const fetchPositions = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3002/allPositions"
        );

        setPositions(response.data);
      } catch (err) {
        console.error("Error fetching positions:", err);
        setError("Unable to fetch positions. Please check the backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchPositions();
  }, []);

  if (loading) {
    return <h3>Loading positions...</h3>;
  }

  if (error) {
    return <p className="loss">{error}</p>;
  }

  return (
    <>
      <h3 className="title">
        Positions ({positions.length})
      </h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&L</th>
              <th>Chg.</th>
            </tr>
          </thead>

          <tbody>
            {positions.map((stock) => {
              const curValue = stock.price * stock.qty;
              const investment = stock.avg * stock.qty;
              const profit = curValue - investment;

              const profClass = profit >= 0 ? "profit" : "loss";

              const dayClass =
                parseFloat(stock.day) >= 0 ? "profit" : "loss";

              return (
                <tr key={stock._id}>
                  <td>{stock.product}</td>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>

                  <td className={profClass}>
                    {profit.toFixed(2)}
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
    </>
  );
};

export default Positions;
