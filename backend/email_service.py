import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from typing import List

def send_email(to_email: str, subject: str, body: str):
    """
    Sends an email using SMTP credentials from environment variables.
    """
    smtp_server = os.getenv("SMTP_SERVER", "smtp.gmail.com")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_password = os.getenv("SMTP_PASSWORD")
    from_email = os.getenv("FROM_EMAIL", smtp_user)

    if not smtp_user or not smtp_password:
        print("SMTP credentials not set. Skipping email.")
        return False

    msg = MIMEMultipart()
    msg["From"] = from_email
    msg["To"] = to_email
    msg["Subject"] = subject

    msg.attach(MIMEText(body, "html"))

    try:
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        server.login(smtp_user, smtp_password)
        server.sendmail(from_email, to_email, msg.as_string())
        server.quit()
        print(f"Email sent to {to_email}")
        return True
    except Exception as e:
        print(f"Failed to send email: {e}")
        return False

def format_stock_email(stocks_data: List[dict]) -> str:
    """
    Formats stock data into an HTML email body.
    """
    html = "<h2>Daily Stock Picks</h2><ul>"
    for stock in stocks_data:
        ticker = stock.get('ticker')
        price = stock.get('current_price')
        sentiment = stock.get('sentiment_label', 'N/A')
        html += f"<li><b>{ticker}</b>: ${price} - Sentiment: {sentiment}</li>"
    html += "</ul>"
    return html
