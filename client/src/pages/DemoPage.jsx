// src/pages/DemoPage.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../App.css";
import { Navigation } from "../components/navigation";
import ThresholdToggle from "../components/threshold";
import { useAuth0 } from "@auth0/auth0-react";
import { saveStock, fetchFavorites, deleteFavorite } from "../favorites";
import { cleanTickers } from "../cleanTickers";
import { Link } from 'react-router-dom';

const DemoPage = () => {
  const [ticker, setTicker] = useState("");
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showNAWarning, setShowNAWarning] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const { user, isAuthenticated, getAccessTokenSilently } = useAuth0();
  const [favorites, setFavorites] = useState([]);
  const user_id = user?.sub;

  useEffect(() => {
    const loadFavorites = async () => {
      if (isAuthenticated && user) {
        const token = await getAccessTokenSilently();
        const favs = await fetchFavorites(token, user.sub);
        setFavorites(favs);
      }
    };
    loadFavorites();
  }, [isAuthenticated, user, getAccessTokenSilently]);

  const handleAutoClean = async () => {
    if (cooldown > 0) {
      alert(`Please wait ${cooldown} second${cooldown !== 1 ? "s" : ""} until auto cleaning again`);
      return;
    }

    // start 3-second cooldown
    setCooldown(3);
    const timer = setInterval(() => {
      setCooldown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    try {
      const cleaned = await cleanTickers(ticker);
      setTicker(cleaned.replace(/["'\n]/g, ""));
      setError("");
    } catch (e) {
      console.error("Auto-clean failed:", e);
      setError("Couldn’t auto-clean tickers.");
    }
  };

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
        `http://127.0.0.1:5000/api/metrics?ticker=${ticker}`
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

  const handleDelete = async (tickerToDelete) => {
    try {
      const token = await getAccessTokenSilently();
      await deleteFavorite(token, user.sub, tickerToDelete);
      const updated = await fetchFavorites(token, user.sub);
      setFavorites(updated);
    } catch (err) {
      console.error("Error deleting favorite:", err);
    }
  };

  return (
    <>
      <a
        href="/data/TickerStats_User_Manual.pdf"
        className="download-manual-btn"
        download
      >
        📄 User Manual
      </a>

      <Link
    to="/new-members-course"
    className="download-manual-btn new-members-btn"
  >
    🎓 New Members Course
  </Link>
      <Navigation />
      <div className="container" style={{ paddingTop: "110px" }}>
        <h1> Stock Comparison Tool</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchMetrics();
          }}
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
            }}
          />
          <button
            type="button"
            onClick={handleAutoClean}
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
            {cooldown > 0 ? `Auto Clean (${cooldown}s)` : "Auto Clean"}
          </button>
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
            &#9888; It looks like we couldn't retrieve data from at least 1 stock.
            Please make sure all ticker symbols are correct.
          </div>
        )}

        {loading && <p className="loading">Fetching data...</p>}
        {error && <p className="error">{error}</p>}

        {data.length > 0 && (
          <div className="table-container">
            <div className="table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Ticker</th>
                  <th>Company</th>
                  {metrics.map((m) => (
                    <th key={m.key}>{m.label}</th>
                  ))}
                  {isAuthenticated && <th>Save</th>}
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
                    {isAuthenticated && (
                      <td>
                        <button
                          onClick={async () => {
                            const token = await getAccessTokenSilently();
                            await saveStock(
                              token,
                              user.sub,
                              stock.ticker
                            );
                            const updated = await fetchFavorites(
                              token,
                              user.sub
                            );
                            setFavorites(updated);
                            alert(
                              `${stock.ticker} saved to favorites!`
                            );
                          }}
                          style={{
                            padding: "0.3rem 0.5rem",
                            fontSize: "1.2rem",
                            backgroundColor: "#4CAF50",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }}
                        >
                          ⭐ SAVE
                        </button>
                      </td>
                    )}
                  </tr>
                ))}

                {/* Summary Rows */}
                  {["avg", "min", "max", "std"].map((type) => (
                    <tr key={type} className="summary-row">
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
                    {isAuthenticated && <td></td>}
                  </tr>
                ))}
              </tbody>
            </table>
            </div>

            <div className="export-buttons">
              <button
                className="export-button"
                onClick={() =>
                  (window.location.href = `http://127.0.0.1:5000/api/export?ticker=${encodeURIComponent(
                    ticker
                  )}`)
                }
              >
                📥 Export CSV
              </button>
              <button
                className="export-button"
                onClick={() =>
                  window.open(
                    `http://127.0.0.1:5000/api/export-xlsx?ticker=${encodeURIComponent(
                      ticker
                    )}`
                  )
                }
              >
                📥 Export Excel (with formatting)
              </button>
            </div>

            <ThresholdToggle />
          </div>
        )}

        {isAuthenticated && favorites.length > 0 && (
          <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2 style={{ color: "white" }}>Your Favorite Stocks</h2>
            <ol
              style={{
                listStylePosition: "inside",
                color: "white",
                padding: 0,
              }}
            >
              {favorites.map((fav, i) => (
                <li
                  key={i}
                  style={{
                    marginBottom: "1rem",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "20px",
                  }}
                >
                  <span>{fav}</span>
                  <button
                    onClick={() => {
                      if (
                        window.confirm(
                          "Are you sure you want to delete this stock?"
                        )
                      ) {
                        handleDelete(fav);
                      }
                    }}
                    style={{
                      width: "100px",
                      backgroundColor: "#667eea",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      padding: "0.5rem",
                    }}
                  >
                    DELETE ❌
                  </button>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </>
  );
};

export default DemoPage;
