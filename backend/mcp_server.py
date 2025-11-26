from mcp.server.fastmcp import FastMCP
from tools import get_stock_data, get_stock_news, analyze_stock_sentiment

# Create an MCP server
mcp = FastMCP("Stock Analysis MCP")

@mcp.tool()
def stock_data(ticker: str) -> str:
    """Get stock data for a ticker"""
    data = get_stock_data(ticker)
    return str(data)

@mcp.tool()
def stock_news(ticker: str) -> str:
    """Get news for a ticker"""
    news = get_stock_news(ticker)
    return str(news)

@mcp.tool()
def stock_sentiment(ticker: str) -> str:
    """Get sentiment analysis for a ticker"""
    data = analyze_stock_sentiment(ticker)
    return str(data)

if __name__ == "__main__":
    mcp.run()
