import React, { useState } from "react";
import { Navigation } from "../components/navigation";

const metrics = [
    {
      name: "Share Price",
      shortDescription: "The current price of one share of the company’s stock.",
      details: {
        what: "The current price of one share of the company’s stock. If you want to buy 1 share today, this is the amount you pay.",
        why: "It shows the real-time value of a stock but doesn’t tell if it’s expensive or cheap on its own.",
        formula: "Live market price.",
        example: "Apple’s share price is $180.",
        goodBad: "High price doesn’t mean “better.”",
        learnMore: "https://www.investopedia.com/articles/stocks/08/stock-prices-fool.asp"
      },
    },
    {
      name: "Market Cap (B)",
      shortDescription: "The total value of all the company’s shares.",
      details: {
        what: "Market Cap = Share Price × Number of Shares.",
        why: "It tells you the company’s size (small-cap, mid-cap, large-cap).",
        formula: "Market Cap = Share Price × Shares Outstanding.",
        example: "$10/share × 1B shares = $10B market cap.",
        goodBad: "Small caps are riskier; large caps are more stable.",
        learnMore: "https://www.investopedia.com/terms/m/marketcapitalization.asp"
      },
    },
    {
      name: "Enterprise Value (B)",
      shortDescription: "The full cost to buy the company, including debt and cash.",
      details: {
        what: "Enterprise Value (EV) shows the true cost to buy a company (market cap + debt - cash).",
        why: "It’s better than Market Cap for judging real worth.",
        formula: "EV = Market Cap + Total Debt - Cash.",
        example: "Market Cap = $10B, Debt = $2B, Cash = $1B → EV = $11B.",
        goodBad: "No good/bad, but watch debt levels.",
        learnMore: "https://www.investopedia.com/terms/e/enterprisevalue.asp"
      },
    },
    {
      name: "Forward P/E",
      shortDescription: "How much investors pay for $1 of future earnings.",
      details: {
        what: "Shows how much investors are paying today for $1 of next year’s earnings.",
        why: "Helps judge if a stock is over- or undervalued based on future earnings.",
        formula: "Forward P/E = Share Price / Expected EPS.",
        example: "Price = $50, EPS = $5 → P/E = 10.",
        goodBad: "Low P/E (<10) can mean undervalued; high (>25) can mean overvalued.",
        learnMore: "https://www.investopedia.com/terms/f/forwardpe.asp"
      },
    },
    {
      name: "Price/Sales",
      shortDescription: "How much investors pay for $1 of sales.",
      details: {
        what: "Shows how much investors pay for each $1 of the company’s sales.",
        why: "Useful when companies don’t have profits yet.",
        formula: "Market Cap / Revenue.",
        example: "Market Cap = $500M, Revenue = $100M → P/S = 5.",
        goodBad: "Lower is usually better (<2 = cheap).",
        learnMore: "https://www.investopedia.com/terms/p/price-to-salesratio.asp"
      },
    },
    {
      name: "Price/Book",
      shortDescription: "Compares stock price to book value (net assets).",
      details: {
        what: "Shows if a stock is trading higher or lower than its net assets.",
        why: "Helps find undervalued stocks.",
        formula: "Share Price / Book Value per Share.",
        example: "Price = $50, Book Value = $25 → P/B = 2.",
        goodBad: "Under 1 can mean undervalued.",
        learnMore: "https://www.investopedia.com/terms/p/price-to-bookratio.asp"
      },
    },
    {
      name: "EV/EBITDA",
      shortDescription: "Value of the company compared to operating earnings.",
      details: {
        what: "Compares total company value to earnings before interest, taxes, and depreciation.",
        why: "Good for comparing across industries.",
        formula: "Enterprise Value / EBITDA.",
        example: "EV = $1B, EBITDA = $100M → EV/EBITDA = 10.",
        goodBad: "8–12 is typical; under 8 may be cheap.",
        learnMore: "https://www.investopedia.com/terms/e/ev-ebitda.asp"
      },
    },
    {
      name: "EV/Revenue",
      shortDescription: "Value of company compared to its sales.",
      details: {
        what: "Shows if a company is expensive relative to its sales.",
        why: "Useful for companies with low profits.",
        formula: "Enterprise Value / Revenue.",
        example: "EV = $1B, Revenue = $500M → 2× EV/Revenue.",
        goodBad: "Lower is better but depends on industry.",
        learnMore: "https://www.investopedia.com/terms/e/ev-revenue-multiple.asp"
      },
    },
    {
      name: "Profit Margin",
      shortDescription: "What % of sales the company keeps as profit.",
      details: {
        what: "Shows what % of sales becomes profit.",
        why: "Measures profitability.",
        formula: "Net Income / Revenue.",
        example: "Profit = $20, Sales = $100 → 20% margin.",
        goodBad: "Higher is better.",
        learnMore: "https://www.investopedia.com/terms/p/profitmargin.asp"
      },
    },
    {
      name: "ROA (Return on Assets)",
      shortDescription: "How efficiently assets are used to make profit.",
      details: {
        what: "Shows how much profit a company makes from its assets.",
        why: "Measures asset efficiency.",
        formula: "Net Income / Total Assets.",
        example: "Income = $10M, Assets = $100M → 10% ROA.",
        goodBad: "5%+ is solid.",
        learnMore: "https://www.investopedia.com/terms/r/returnonassets.asp"
      },
    },
    {
      name: "ROE (Return on Equity)",
      shortDescription: "Profitability from shareholder investments.",
      details: {
        what: "Shows how much profit is made from investor money.",
        why: "Measures how well company uses shareholder funds.",
        formula: "Net Income / Shareholders’ Equity.",
        example: "Income = $20M, Equity = $100M → 20% ROE.",
        goodBad: "15%+ is strong.",
        learnMore: "https://www.investopedia.com/terms/r/returnonequity.asp"
      },
    },
    {
      name: "Debt/Equity",
      shortDescription: "How much debt the company uses vs equity.",
      details: {
        what: "Shows company’s debt level compared to equity.",
        why: "Tells financial risk.",
        formula: "Total Debt / Shareholders’ Equity.",
        example: "Debt = $200M, Equity = $100M → 2×.",
        goodBad: "Under 1 = safer; over 2 = risky.",
        learnMore: "https://www.investopedia.com/terms/d/debtequityratio.asp"
      },
    },
    {
      name: "Beta",
      shortDescription: "Risk level compared to the market.",
      details: {
        what: "Beta measures volatility compared to the market.",
        why: "Helps know risk level.",
        formula: "Statistical measure.",
        example: "Beta = 1 (normal), 1.5 (50% more volatile), 0.5 (50% less volatile).",
        goodBad: "Low = safer; high = more risky.",
        learnMore: "https://www.investopedia.com/terms/b/beta.asp"
      },
    },
  ];
  

const NewMembersCourse = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(null); // collapse if same one clicked again
    } else {
      setExpandedIndex(index); // expand new one
    }
  };

  return (
    <>
      <Navigation />
      <div className="container mx-auto px-4 py-10">
        <div className="container" style={{ paddingTop: "110px" }}>
          <h1>🎓 New Members Course</h1>
          <p>
            Welcome to the New Members Course! Here you'll learn everything you
            need to get started with the app and understand key investment
            concepts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-1"
            >
              <h2 className="text-2xl font-bold text-white mb-3">
                {metric.name}
              </h2>
              <p className="text-gray-300 mb-6">{metric.shortDescription}</p>
              <button
                style={{
                  backgroundColor: "#667eea",
                  color: "#000",
                  fontWeight: "600",
                  border: "#667eea",
                  padding: "0.5rem 1rem",
                  borderRadius: "0.5rem",
                  width: "10%",
                  cursor: "pointer",
                }}
                onClick={() => toggleExpand(index)}
              >
                {expandedIndex === index ? "Hide Details" : "Learn More"}
              </button>

              {expandedIndex === index && (
                <div className="mt-4 bg-gray-700 rounded-lg p-4 text-gray-200 text-sm">
                  <p className="mb-2">
                    <strong>What is it?</strong> {metric.details.what}
                  </p>
                  <p className="mb-2">
                    <strong>Why it matters:</strong> {metric.details.why}
                  </p>
                  <p className="mb-2">
                    <strong>Formula:</strong> {metric.details.formula}
                  </p>
                  <p className="mb-2">
                    <strong>Example:</strong> {metric.details.example}
                  </p>
                  <p>
                    <strong>Good vs. Bad:</strong> {metric.details.goodBad}
                  </p>
                  <a
      href={metric.details.learnMore}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-400 underline mt-2 inline-block"
    >
      Learn more on Investopedia
    </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default NewMembersCourse;
