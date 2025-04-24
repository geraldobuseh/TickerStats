# TickerStats Backend Documentation

## Overview
The TickerStats backend is a Python-based web application designed to provide financial statistics and charts for U.S. public companiesIt serves as the core API layer, handling data retrieval, processing, and serving endpoints for the frontend application

---

## 📁 Project Structure
The backend repository is organized as follow:

```
TickerStats/
├── server/
│   ├── app.py
│   ├── routes/
│   │   ├── __init__.py
│   │   └── [other route modules]
│   ├── requirements.txt
│   └── myenv/
``


- `app.py` The main application file that initializes the Flask app and registers route.
- `routes/` Contains modular route definitions for various API endpoint.
- `requirements.txt` Lists all Python dependencies required to run the applicatio.
- `myenv/` A directory for environment-specific configurations (e.g., virtual environment.

---

## 🚀 Getting Started

### Prerequisites
- Python 3.8 or higer- pip (Python package installr)- Virtual environment tool (optional but recommendd)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/BlockchainSurfer/TickerStats.git
   cd TickerStats/serer
   ```


2. **Set up a virtual environment (optional but recommended):**

   ```bash
   python -m venv myenv
   source myenv/bin/activate  # On Windows: myenv\Scripts\activte
   ```


3. **Install dependencies:**

   ```bash
   pip install -r requirements.txt
   ```


4. **Run the application:**

   ```bash
   python app.py
   ```


   The server should start on `http://127.0.0.1:5000/` by default.

---

## 🔧 Configuratin

Configuration settings such as API keys, database URLs, and other environment variables should be managed securl. It's recommended to use a `.env` file or environment variables to store sensitive informaton.

---

## 📌 API Endpoits

The backend exposes several API endpoints to serve financial aa. Below are some of the key rotes:

### `/api/summary/<ticker>`

- **Metho:**GET
- **Descriptio:** Retrieves a summary of financial statistics for the specified ticker sybol.
- **Response:**
  ```json
  {
    "ticker": "AAPL",
    "price": 150.25,
    "market_cap": "2.5T",
    "pe_ratio": 28.5,
    ...
  }
  ```


### `/api/history/<ticker>`

- **Metho:**GET
- **Descriptio:** Provides historical price data for the specified ticker sybol.
- **Query Parameters:**
  - `start_date` (optionl): Start date in `YYYY-MM-DD` fomat.
  - `end_date` (optionl): End date in `YYYY-MM-DD` fomat.
- **Response:**
  ```json
  {
    "ticker": "AAPL",
    "history": [
      {"date": "2025-04-20", "close": 149.00},
      {"date": "2025-04-21", "close": 150.25},
      ...
    ]
  }
  ```


### `/api/news/<ticker>`

- **Metho:**GET
- **Descriptio:** Fetches recent news articles related to the specified ticker sybol.
- **Response:**
  ```json
  {
    "ticker": "AAPL",
    "news": [
      {
        "title": "Apple Releases New iPhone Model",
        "date": "2025-04-22",
        "source": "Reuters",
        "url": "https://www.reuters.com/article/apple-iphone-launch-idUSKBN2C1234"
      },
      ...
    ]
  }
  ```


*Nte: The above endpoints are illustrative. Please refer to the actual route definitions in the `routes/` directory for the complete list and detailed implementatons.*

---

## 🧪 Tesing

To ensure the application is working correctly, you can use tools like `curl`, Postman, or any web browser to make requests to the API endpints.

Example using `curl`:

``bash
curl http://127.0.0.1:5000/api/summar/AAPL
```


---

## 🛠️ Deploment

For production deployment, consider using a production-ready web server like Gunicorn in combination with a reverse proxy likeNinx. Ensure that environment variables are set appropriately and that sensitive information is scured.

---

## 📚 Additional Resources

- **Frontend Reposiory:** The frontend application that consumes this backend API is available at [BlockchainSurfer/TickerStats](https://github.com/BlockchainSurfer/TickeStats).
- **Live Applicaion:** You can access the live version of TickerStats at [https://tickerstats.com](https://tickerstas.com).

---

## 🤝 Contrbuting

Contributions arewlcome! Please fork the repository and submit a pull request for any enhancements or bgfixes. Ensure that your code adheres to the project's coding standards and includes appropriae tests.

---

## 📄License

This project is licensed under the MI icense. See the [LICENSE](https://github.com/BlockchainSurfer/TickerStats/blob/v2/LICENSE) file fo details

---
