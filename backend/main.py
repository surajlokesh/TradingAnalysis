from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
from tools import get_stock_data, get_stock_news, analyze_stock_sentiment
from scheduler import start_scheduler, daily_stock_job
from email_service import send_email

app = FastAPI(title="Stock Analysis App")

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Start scheduler on startup
@app.on_event("startup")
def on_startup():
    start_scheduler()

class ChatRequest(BaseModel):
    message: str
    api_key: Optional[str] = None

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Stock Analysis API is running"}

@app.get("/api/stock/{ticker}")
def get_stock(ticker: str):
    data = get_stock_data(ticker)
    if "error" in data:
        raise HTTPException(status_code=404, detail=data["error"])
    return data

@app.get("/api/stock/{ticker}/sentiment")
def get_sentiment(ticker: str):
    data = analyze_stock_sentiment(ticker)
    return data

@app.post("/api/chat")
def chat(request: ChatRequest = Body(...)):
    """
    Simple chat endpoint. In a real app, this would call an LLM.
    Here we'll do simple keyword detection to call tools.
    """
    msg = request.message.upper()
    
    # Very basic intent detection
    words = msg.split()
    ticker = None
    for word in words:
        if len(word) <= 5 and word.isalpha():
            # Potential ticker?
            # Verify if it has data
            if word in ["AAPL", "GOOGL", "MSFT", "AMZN", "TSLA", "NVDA", "AMD", "META", "GME", "AMC"]:
                ticker = word
                break
    
    if ticker:
        data = get_stock_data(ticker)
        sentiment = analyze_stock_sentiment(ticker)
        return {
            "response": f"I found data for {ticker}.",
            "data": data,
            "sentiment": sentiment
        }
    
    return {
        "response": "I couldn't identify a stock ticker in your message. Try asking about AAPL, GOOGL, etc.",
        "data": None
    }

@app.post("/api/test-email")
def test_email(to_email: str = Body(..., embed=True)):
    """
    Trigger the daily email logic immediately to a specific address.
    """
    # We reuse the logic but override the recipient
    # This is a bit hacky, normally we'd pass the email to the job
    # For now, let's just run the job logic and send to this email
    from tools import get_stock_data, analyze_stock_sentiment
    from email_service import format_stock_email
    
    # Get data
    watchlist = ["AAPL", "MSFT"] # Short list for test
    results = []
    for ticker in watchlist:
        data = get_stock_data(ticker)
        if "error" not in data:
            sentiment = analyze_stock_sentiment(ticker)
            data.update(sentiment)
            results.append(data)
            
    body = format_stock_email(results)
    success = send_email(to_email, "Test Stock Brief", body)
    return {"success": success}
