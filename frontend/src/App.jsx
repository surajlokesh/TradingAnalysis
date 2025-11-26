import React, { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import Dashboard from './components/Dashboard';
import WatchlistPanel from './components/WatchlistPanel';
import MarketOverview from './components/MarketOverview';

function App() {
  const [stockData, setStockData] = useState(null);
  const [sentimentData, setSentimentData] = useState(null);

  const handleDataReceived = (data, sentiment) => {
    setStockData(data);
    setSentimentData(sentiment);
  };

  const handleWatchlistClick = (ticker) => {
    // Simulate clicking on a stock from watchlist
    const input = `Analyze ${ticker}`;
    // This will be handled by the ChatInterface component
    console.log('Watchlist click:', ticker);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto">
        {/* Header */}
        <header className="mb-8 animate-slide-up">
          <div className="card-glass">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-accent via-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-accent/20 pulse-glow">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold gradient-text">
                    StockMind AI
                  </h1>
                  <p className="text-slate-400 text-sm md:text-base">Intelligent Stock Analysis & Daily Insights</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span className="text-emerald-400 font-medium text-sm">Market Open</span>
                </div>
                
                <button className="btn btn-secondary text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Market Overview */}
        <div className="mb-6 animate-slide-up" style={{ animationDelay: '50ms' }}>
          <MarketOverview />
        </div>

        <main className="grid grid-cols-1 xl:grid-cols-12 gap-6 md:gap-8">
          {/* Left Column: Chat & Watchlist */}
          <div className="xl:col-span-4 space-y-6">
            <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
              <ChatInterface onDataReceived={handleDataReceived} />
            </div>
            
            <div className="animate-slide-up" style={{ animationDelay: '150ms' }}>
              <WatchlistPanel onStockClick={handleWatchlistClick} />
            </div>
            
            <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
              <div className="card-glass">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-white">Daily Briefing</h3>
                    <p className="text-xs text-slate-400">Every morning at 8 AM</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 mb-4">
                  Get 5-8 curated stock picks delivered to your inbox with AI-powered analysis and sentiment insights.
                </p>
                <button 
                  onClick={() => alert("Email subscription feature - configure SMTP in backend/.env")}
                  className="w-full btn btn-secondary text-sm flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  Configure Email Alerts
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Dashboard */}
          <div className="xl:col-span-8 animate-slide-up" style={{ animationDelay: '150ms' }}>
            <Dashboard stockData={stockData} sentimentData={sentimentData} />
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-12 text-center text-slate-500 text-sm animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center justify-center gap-2 mb-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            <span>Powered by Yahoo Finance • Built with React & FastAPI</span>
          </div>
          <p className="text-xs text-slate-600">Real-time data • AI-powered insights • Premium analytics</p>
        </footer>
      </div>
    </div>
  );
}

export default App;

