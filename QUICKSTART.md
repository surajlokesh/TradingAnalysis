# 📊 StockMind AI - Quick Start Guide

## 🎯 How to Run the App

### Option 1: Using the Startup Script (Easiest)
```bash
./start.sh
```

This will automatically:
- Set up the backend virtual environment (if needed)
- Install all dependencies
- Start both backend and frontend servers

### Option 2: Manual Setup

#### Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8003
```

#### Frontend (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

## 🌐 Access the App

- **Frontend**: http://localhost:5173 (or the port shown in terminal)
- **Backend API**: http://localhost:8003

## 🎨 Features

### Premium UI Design
- ✨ Glassmorphism effects
- 🌈 Gradient animations
- 💫 Smooth transitions
- 📱 Fully responsive

### Stock Analysis
- 📈 Real-time stock data from Yahoo Finance
- 🤖 AI-powered sentiment analysis
- 📰 News aggregation
- 📊 Interactive dashboard

### Daily Email Briefings
Configure SMTP in `backend/.env`:
```env
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
TARGET_EMAIL=recipient@example.com
```

## 💡 Usage Tips

1. **Quick Stock Analysis**: Use the quick action buttons (AAPL, GOOGL, MSFT, TSLA)
2. **Custom Queries**: Type "Analyze [TICKER]" in the chat
3. **View Details**: The dashboard updates automatically with comprehensive metrics

## 🛠️ Tech Stack

**Frontend:**
- React + Vite
- Tailwind CSS
- Modern animations & effects

**Backend:**
- FastAPI
- yfinance (stock data)
- TextBlob (sentiment analysis)
- APScheduler (email scheduling)

## 📝 Notes

- The CSS lint warnings about `@tailwind` and `@apply` are expected - these are Tailwind directives that work correctly at runtime
- Make sure port 8003 is available for the backend
- The frontend will automatically find an available port if 5173 is in use

## 🐛 Troubleshooting

**"Module not found" errors:**
```bash
cd backend
source venv/bin/activate
pip install -r requirements.txt
```

**Port already in use:**
```bash
# Change the port in the command
python -m uvicorn main:app --reload --port 8004
# Update frontend/src/components/ChatInterface.jsx to match
```

## 🎉 Enjoy!

Your premium stock analysis platform is ready to use!
