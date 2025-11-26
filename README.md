# 📈 StockMind AI - Intelligent Stock Analysis Platform

A powerful stock analysis platform with AI-powered insights, sentiment analysis, and daily email briefings.

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 20.17+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Create and activate virtual environment:**
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies:**
```bash
pip install -r requirements.txt
```

4. **Run the backend server:**
```bash
python -m uvicorn main:app --reload --port 8003
```

The backend will be available at `http://localhost:8003`

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` (or similar)

## 🎯 Features

- **Real-time Stock Data**: Powered by Yahoo Finance
- **Sentiment Analysis**: AI-driven news sentiment analysis
- **Interactive Dashboard**: Beautiful, responsive UI
- **Daily Email Briefings**: Get 5-8 stock picks every morning
- **MCP Server**: Model Context Protocol integration

## 📧 Email Configuration (Optional)

To enable daily email briefings, create a `.env` file in the `backend` directory:

```env
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
FROM_EMAIL=your-email@gmail.com
TARGET_EMAIL=recipient@example.com
```

## 🎨 Usage

1. Open the frontend URL in your browser
2. Type a query like "Analyze AAPL" or "Check MSFT"
3. View real-time stock data, sentiment analysis, and insights
4. Dashboard updates automatically with comprehensive metrics

## 🛠️ Tech Stack

**Backend:**
- FastAPI
- yfinance
- TextBlob (sentiment analysis)
- APScheduler (email scheduling)
- MCP (Model Context Protocol)

**Frontend:**
- React + Vite
- Tailwind CSS
- Modern, responsive design

## 📝 API Endpoints

- `GET /` - Health check
- `GET /api/stock/{ticker}` - Get stock data
- `GET /api/stock/{ticker}/sentiment` - Get sentiment analysis
- `POST /api/chat` - Chat interface
- `POST /api/test-email` - Test email functionality

## 🔧 Troubleshooting

**Port already in use:**
```bash
# Change the port in the command
python -m uvicorn main:app --reload --port 8004
```

**Module not found errors:**
```bash
# Make sure you're in the virtual environment
source venv/bin/activate
pip install -r requirements.txt
```

## 📄 License

MIT License
