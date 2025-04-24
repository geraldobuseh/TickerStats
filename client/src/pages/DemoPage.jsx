// src/pages/DemoPage.jsx
import React, { useState } from "react";
import axios from "axios";
import "../App.css";
import { NavigationOnDemo } from "../components/navigationOnDemo";
import ThresholdToggle from "../components/threshold";

const DemoPage = () => {
  const [ticker, setTicker] = useState("");
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showNAWarning, setShowNAWarning] = useState(false);

  const metrics = [
    { key: "share_price", label: "Share Price" },
    { key: "market_cap_billion", label: "Market Cap (B)" },
    { key: "enterprise_value_billion", label: "Enterprise Value (B)" },
    { key: "forward_pe", label: "Forward P/E" },
    { key: "price_sales", label: "Price/Sales" },
    { key: "price_book", label: "Price/Book" },
    { key: "ev_ebitda", label: "EV/EBITDA" },
    { key: "ev_revenue", label: "EV/Revenue" },
    { key: "profit_margin", label: "Profit Margin" },
    { key: "return_on_assets", label: "ROA" },
    { key: "return_on_equity", label: "ROE" },
    { key: "debt_equity", label: "Debt/Equity" },
    { key: "beta", label: "Beta" },
  ];

  const thresholds = {
    forward_pe: { value: 23.79, type: "lower" },
    price_sales: { value: 3.69, type: "lower" },
    price_book: { value: 8.91, type: "lower" },
    ev_ebitda: { value: 19.77, type: "lower" },
    ev_revenue: { value: 4.09, type: "lower" },
    profit_margin: { value: 0.133, type: "higher" },
    return_on_assets: { value: 0.0775, type: "higher" },
    return_on_equity: { value: 0.2588, type: "higher" },
    debt_equity: { value: 145.25, type: "lower" },
    beta: { value: 1.13, type: "lower" },
  };

  const isPercentageMetric = (key) =>
    ["profit_margin", "return_on_assets", "return_on_equity"].includes(key);

  const getCellColor = (key, value) => {
    if (!(key in thresholds) || typeof value !== "number") return "";
    const { value: threshold, type } = thresholds[key];
    return type === "lower"
      ? value <= threshold
        ? "green-cell"
        : "red-cell"
      : value >= threshold
      ? "green-cell"
      : "red-cell";
  };

  const computeStats = (key, type) => {
    const values = data.map((d) => d[key]).filter((v) => typeof v === "number");
    if (values.length === 0) return "N/A";
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance =
      values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length;
    const std = Math.sqrt(variance);
    let result;
    switch (type) {
      case "avg":
        result = mean;
        break;
      case "min":
        result = Math.min(...values);
        break;
      case "max":
        result = Math.max(...values);
        break;
      case "std":
        result = std;
        break;
      default:
        return "N/A";
    }
    if (key === "debt_equity") return result.toFixed(2) + "%";
    if (isPercentageMetric(key)) return (result * 100).toFixed(2) + "%";
    return result.toFixed(2);
  };

  const fetchMetrics = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://tickerstats-22rs.onrender.com/api/metrics?ticker=${ticker}`
      );
      const fetched = res.data;
      setData(fetched);
      setError("");
      const hasNA = fetched.some((stock) =>
        metrics.some((m) => typeof stock[m.key] !== "number")
      );
      setShowNAWarning(hasNA);
    } catch (err) {
      setError("Invalid ticker or server error.");
      setData([]);
      setShowNAWarning(false);
    }
    setLoading(false);
  };

  return (
    <><a
      href="/data/TickerStats_User_Manual.pdf"
      className="download-manual-btn"
      download
    >
      📄 User Manual
    </a>
    <>
        <NavigationOnDemo />
        <div className="container" style={{ paddingTop: "110px" }}>
          <h1>📊 BSIF Stock Comparison Tool</h1>
          <br></br>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchMetrics();
            } }
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              margin: "1rem 0",
            }}
          >
            <input
              value={ticker}
              onChange={(e) => setTicker(e.target.value.toUpperCase())}
              placeholder="Enter tickers (e.g., AAPL, MSFT, TSLA)"
              style={{
                flex: 1,
                padding: "1rem",
                fontSize: "2rem",
                border: "1px solid #ccc",
                borderRadius: "4px",
                outline: "none",
                color: "black",
              }} />
            <button
              type="submit"
              style={{
                padding: "1.1rem 1.5rem",
                fontSize: "2rem",
                backgroundColor: "#667eea",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Compare
            </button>
          </form>

          {showNAWarning && (
            <div className="alert-box">
              &#9888; It looks like we couldn't retrieve data from at least 1 stock. Please make sure all ticker symbols are correct.
            </div>
          )}

          {loading && <p className="loading">Fetching data...</p>}
          {error && <p className="error">{error}</p>}

          {data.length > 0 && (
            <div className="table-container">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Ticker</th>
                    <th>Company</th>
                    {metrics.map((m) => (
                      <th key={m.key}>{m.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.map((stock, idx) => (
                    <tr key={idx}>
                      <td>{stock.ticker}</td>
                      <td>{stock.company_name}</td>
                      {metrics.map((m) => (
                        <td
                          key={m.key}
                          className={getCellColor(m.key, stock[m.key])}
                        >
                          {typeof stock[m.key] === "number"
                            ? isPercentageMetric(m.key)
                              ? (stock[m.key] * 100).toFixed(2) + "%"
                              : m.key === "debt_equity"
                                ? stock[m.key].toFixed(2) + "%"
                                : stock[m.key].toFixed(2)
                            : "N/A"}
                        </td>
                      ))}
                    </tr>
                  ))}

                  {/* Summary Rows */}
                  {["avg", "min", "max", "std"].map((type) => (
                    <tr key={type}>
                      <td>
                        <strong>
                          {type === "avg"
                            ? "Average"
                            : type === "min"
                              ? "Minimum"
                              : type === "max"
                                ? "Maximum"
                                : "St. Dev"}
                        </strong>
                      </td>
                      <td></td>
                      {metrics.map((m) => (
                        <td key={m.key}>{computeStats(m.key, type)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="export-buttons">
                <button
                  className="export-button"
                  onClick={() => (window.location.href = `https://tickerstats-22rs.onrender.com/api/export?ticker=${encodeURIComponent(
                    ticker
                  )}`)}
                >
                  📥 Export CSV
                </button>
                <button
                  className="export-button"
                  onClick={() => window.open(
                    `https://tickerstats-22rs.onrender.com/api/export-xlsx?ticker=${encodeURIComponent(
                      ticker
                    )}`
                  )}
                >
                  📥 Export Excel (with formatting)
                </button>
              </div>


              <ThresholdToggle />
            </div>
          )}
        </div>
      </></>
  );
};

export default DemoPage;
