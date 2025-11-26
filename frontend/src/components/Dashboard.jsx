import React from 'react';

const Dashboard = ({ stockData, sentimentData }) => {
  if (!stockData) {
    return (
      <div className="card h-full flex flex-col items-center justify-center text-slate-400 min-h-[600px]">
        <div className="text-center space-y-4 animate-slide-up">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-accent/20 to-purple-500/20 rounded-2xl flex items-center justify-center">
            <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div>
            <p className="text-lg font-medium text-slate-300">Ready to analyze stocks</p>
            <p className="text-sm text-slate-500 mt-2">Ask the AI to analyze a stock to see detailed insights</p>
          </div>
        </div>
      </div>
    );
  }

  const isPositive = sentimentData?.sentiment_label === 'Positive';
  const isNegative = sentimentData?.sentiment_label === 'Negative';
  
  const sentimentColor = isPositive ? 'text-emerald-400' : isNegative ? 'text-rose-400' : 'text-amber-400';
  const sentimentBg = isPositive ? 'bg-emerald-500/20' : isNegative ? 'bg-rose-500/20' : 'bg-amber-500/20';
  const sentimentBorder = isPositive ? 'border-emerald-500/30' : isNegative ? 'border-rose-500/30' : 'border-amber-500/30';

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Main Stats */}
      <div className="card">
        <div className="flex justify-between items-start mb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-bold text-white font-mono tracking-tight">{stockData.ticker}</h1>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${sentimentBg} ${sentimentColor} ${sentimentBorder} border`}>
                {sentimentData?.sentiment_label || 'Neutral'}
              </span>
            </div>
            <p className="text-slate-400 text-lg">{stockData.name}</p>
            {stockData.sector && (
              <p className="text-sm text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  {stockData.sector}
                </span>
              </p>
            )}
          </div>
          <div className="text-right">
            <div className="text-4xl font-mono font-bold gradient-text pulse-glow">
              ${stockData.current_price?.toFixed(2) || 'N/A'}
            </div>
            <div className="text-sm text-slate-400 mt-1">Current Price</div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="stat-card group">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400 text-sm font-medium">Market Cap</p>
              <svg className="w-5 h-5 text-accent opacity-50 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="font-mono text-xl font-bold text-white">
              ${(stockData.market_cap / 1e9).toFixed(2)}B
            </p>
          </div>
          
          <div className="stat-card group">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400 text-sm font-medium">P/E Ratio</p>
              <svg className="w-5 h-5 text-purple-400 opacity-50 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <p className="font-mono text-xl font-bold text-white">
              {stockData.pe_ratio?.toFixed(2) || 'N/A'}
            </p>
          </div>
          
          <div className="stat-card group">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400 text-sm font-medium">Recommendation</p>
              <svg className="w-5 h-5 text-blue-400 opacity-50 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            <p className="text-lg font-bold text-white capitalize truncate">
              {stockData.recommendation?.replace('_', ' ') || 'N/A'}
            </p>
          </div>
          
          <div className="stat-card group">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400 text-sm font-medium">News Count</p>
              <svg className="w-5 h-5 text-pink-400 opacity-50 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <p className="font-mono text-xl font-bold text-white">
              {sentimentData?.news_count || 0}
            </p>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="text-xl font-bold text-white">Business Summary</h3>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/30">
          <p className="text-slate-300 leading-relaxed text-sm h-48 overflow-y-auto scrollbar-thin pr-2">
            {stockData.summary || 'No summary available.'}
          </p>
        </div>
      </div>

      {/* Sentiment Analysis */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <h3 className="text-xl font-bold text-white">Sentiment Analysis</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 bg-slate-800/50 h-6 rounded-full overflow-hidden border border-slate-700/50">
              <div 
                className={`h-full transition-all duration-700 ease-out ${
                  isPositive ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' : 
                  isNegative ? 'bg-gradient-to-r from-rose-500 to-rose-400' : 
                  'bg-gradient-to-r from-amber-500 to-amber-400'
                }`}
                style={{ width: `${Math.min(Math.abs(sentimentData?.average_polarity || 0) * 100, 100)}%` }}
              />
            </div>
            <div className="flex items-center gap-2">
              <span className={`font-mono font-bold text-lg ${sentimentColor}`}>
                {(sentimentData?.average_polarity || 0).toFixed(3)}
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">
              Based on <span className="font-semibold text-white">{sentimentData?.news_count || 0}</span> recent articles
            </span>
            <span className={`px-3 py-1 rounded-full font-medium ${sentimentBg} ${sentimentColor}`}>
              {sentimentData?.sentiment_label || 'Neutral'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

