from flask import Flask, request, jsonify
from flask_cors import CORS
import yfinance as yf
from routes.export import export_bp
from routes.exportXl import export_xl_bp
from dotenv import load_dotenv
import os
from pymongo import MongoClient

load_dotenv()
MONGODB_URI = os.getenv("MONGODB_URI")

client = MongoClient(MONGODB_URI)
db = client["tickerstats"]
users_collection = db["users"]
print(f"Using Mongo URI: {MONGODB_URI[:50]}...")  # near your `MongoClient(...)` line


app = Flask(__name__)
app.register_blueprint(export_bp)
app.register_blueprint(export_xl_bp)

CORS(app, supports_credentials=True)

def get_metric(info, key, divisor=1, round_to=3):
    try:
        val = info.get(key, None)
        if val is None:
            return None
        return round(val / divisor, round_to)
    except:
        return None

@app.route('/api/metrics', methods=['GET'])
def get_metrics():
    tickers = request.args.get('ticker')
    if not tickers:
        return jsonify({"error": "Ticker is required"}), 400

    tickers = [t.strip().upper() for t in tickers.split(',')]
    results = []

    for ticker in tickers:
        try:
            stock = yf.Ticker(ticker)
            info = stock.info

            data = {
                "ticker": ticker,
                "company_name": info.get("longName"),
                "share_price": get_metric(info, "currentPrice"),
                "market_cap_billion": get_metric(info, "marketCap", divisor=1e9),
                "enterprise_value_billion": get_metric(info, "enterpriseValue", divisor=1e9),
                "forward_pe": get_metric(info, "forwardPE"),
                "price_sales": get_metric(info, "priceToSalesTrailing12Months"),
                "price_book": get_metric(info, "priceToBook"),
                "ev_ebitda": get_metric(info, "enterpriseToEbitda"),
                "ev_revenue": get_metric(info, "enterpriseToRevenue"),
                "profit_margin": get_metric(info, "profitMargins"),
                "return_on_assets": get_metric(info, "returnOnAssets"),
                "return_on_equity": get_metric(info, "returnOnEquity"),
                "debt_equity": get_metric(info, "debtToEquity"),
                "beta": get_metric(info, "beta")
            }

            results.append(data)

        except Exception as e:
            results.append({"ticker": ticker, "error": str(e)})

    return jsonify(results)

@app.route('/api/save-stock', methods=['POST'])
def save_stock():
    data = request.get_json()
    user_id = data.get("user_id")  # In production, extract from Auth0 token
    stock = data.get("stock")

    if not user_id or not stock:
        return jsonify({"error": "Missing user_id or stock"}), 400

    users_collection.update_one(
        {"user_id": user_id},
        {"$addToSet": {"favorites": stock}},  # addToSet avoids duplicates
        upsert=True
    )
    return jsonify({"message": f"{stock} added to favorites."}), 200

@app.route('/api/favorites', methods=['GET'])
def get_favorites():
    user_id = request.args.get("user_id")  # Eventually pull from Auth0 token

    if not user_id:
        return jsonify({"error": "Missing user_id"}), 400

    user = users_collection.find_one({"user_id": user_id})
    if not user:
        return jsonify([])

    return jsonify(user.get("favorites", []))

@app.route('/api/favorites', methods=['DELETE'])
def delete_favorite():
    data = request.get_json()
    user_id = data.get('user_id')
    ticker = data.get('ticker')

    result = users_collection.update_one(
        {"user_id": user_id},
        {"$pull": {"favorites": ticker}}
    )

    if result.modified_count > 0:
        return jsonify({"message": "Deleted successfully"}), 200
    else:
        return jsonify({"message": "Ticker not found"}), 404




if __name__ == '__main__':
    app.run(debug=True)
