# TickerStats

TickerStats is a web application designed to provide real-time statistics and insights for various financial instruments. The application is structured into two main components:

1. **Client**: A React-based frontend that offers an interactive user interface.
2. **Server**: A Python backend built with Flask that handles data processing and API interactions.

## Features

- **Real-time Data Visualization**: Displays up-to-date statistics for selected financial instruments.
- **User-friendly Interface**: Intuitive design for seamless navigation and data interpretation.
- **Scalable Architecture**: Modular design allowing for easy expansion and maintenance.

## Project Structure

The repository is organized as follows:

- `client/`: Contains the React frontend application.
- `server/`: Contains the Flask backend application.

## Getting Started

### Prerequisites

Ensure you have the following installed on your system:

- **Node.js** (for the client)
- **Python 3.x** (for the server)
- **pip** (Python package installer)

### Setup and Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/BlockchainSurfer/TickerStats.git
cd TickerStats
```

#### 2. Set Up the Server

Navigate to the `server` directory and create a virtual environment:

```bash
cd server
python3 -m venv venv
source venv/bin/activate  # On Windows, use 'venv\Scripts\activate'
```

Install the required Python packages:

```bash
pip install -r requirements.txt
```

Start the Flask server:

```bash
python app.py
```

By default, the server will run on `http://127.0.0.1:5000/`.

#### 3. Set Up the Client

Open a new terminal, navigate to the `client` directory, and install the necessary npm packages:

```bash
cd client
npm install
```

Start the React development server:

```bash
npm start
```

The client will run on `http://localhost:3000/` and will automatically open in your default web browser.

## Usage

Once both the client and server are running:

1. Open the client application in your browser.
2. Interact with the interface to view real-time statistics for various financial instruments.

## Contributing

We welcome contributions! To contribute:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/YourFeature`).
3. Commit your changes (`git commit -m 'Add some feature'`).
4. Push to the branch (`git push origin feature/YourFeature`).
5. Create a new Pull Request.

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.

---

For more information, visit our [GitHub repository](https://github.com/BlockchainSurfer/TickerStats/tree/v2). 
