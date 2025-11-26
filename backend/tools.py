import yfinance as yf
from textblob import TextBlob
from typing import List, Dict, Any

def get_stock_data(ticker: str) -> Dict[str, Any]:
    """
    Fetches stock data for a given ticker using yfinance.
    """
    try:
        stock = yf.Ticker(ticker)
        info = stock.info
        # Basic info
        data = {
            "ticker": ticker,
            "name": info.get("longName"),
            "current_price": info.get("currentPrice"),
            "market_cap": info.get("marketCap"),
            "pe_ratio": info.get("trailingPE"),
            "sector": info.get("sector"),
            "summary": info.get("longBusinessSummary"),
            "recommendation": info.get("recommendationKey")
        }
        return data
    except Exception as e:
        return {"error": str(e)}

def get_stock_news(ticker: str) -> List[Dict[str, Any]]:
    """
    Fetches recent news for a given ticker.
    """
    try:
        stock = yf.Ticker(ticker)
        news = stock.news
        return news if news else []
    except Exception as e:
        return [{"error": str(e)}]

def analyze_sentiment(text: str) -> Dict[str, float]:
    """
    Analyzes the sentiment of a text using TextBlob.
    Returns polarity (-1 to 1) and subjectivity (0 to 1).
    """
    blob = TextBlob(text)
    return {
        "polarity": blob.sentiment.polarity,
        "subjectivity": blob.sentiment.subjectivity
    }

def analyze_stock_sentiment(ticker: str) -> Dict[str, Any]:
    """
    Fetches news and analyzes sentiment for a stock.
    """
    news = get_stock_news(ticker)
    if not news or "error" in news[0]:
        return {"error": "No news found or error fetching news"}
    
    total_polarity = 0
    count = 0
    
    for item in news:
        title = item.get("title", "")
        if title:
            sentiment = analyze_sentiment(title)
            total_polarity += sentiment["polarity"]
            count += 1
            
    avg_polarity = total_polarity / count if count > 0 else 0
    
    sentiment_label = "Neutral"
    if avg_polarity > 0.1:
        sentiment_label = "Positive"
    elif avg_polarity < -0.1:
        sentiment_label = "Negative"
        
    return {
        "ticker": ticker,
        "average_polarity": avg_polarity,
        "sentiment_label": sentiment_label,
        "news_count": count
    }
