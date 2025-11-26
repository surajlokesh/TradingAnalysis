from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.cron import CronTrigger
import time
import os
from tools import get_stock_data, analyze_stock_sentiment
from email_service import send_email, format_stock_email

# List of stocks to monitor (could be dynamic in future)
WATCHLIST = ["AAPL", "GOOGL", "MSFT", "AMZN", "TSLA", "NVDA", "AMD", "META"]

def daily_stock_job():
    print("Running daily stock job...")
    results = []
    for ticker in WATCHLIST:
        data = get_stock_data(ticker)
        if "error" not in data:
            sentiment = analyze_stock_sentiment(ticker)
            data.update(sentiment)
            results.append(data)
    
    # Filter or sort? For now just send all
    email_body = format_stock_email(results)
    target_email = os.getenv("TARGET_EMAIL")
    if target_email:
        send_email(target_email, "Your Daily Stock Brief", email_body)
    else:
        print("No TARGET_EMAIL set. Skipping email.")

def start_scheduler():
    scheduler = BackgroundScheduler()
    # Run every day at 8:00 AM
    trigger = CronTrigger(hour=8, minute=0)
    scheduler.add_job(daily_stock_job, trigger)
    scheduler.start()
    print("Scheduler started.")
    return scheduler
