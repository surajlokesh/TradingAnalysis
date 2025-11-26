import React, { useState } from 'react';

const StockCard = ({ ticker, name, price, change, onClick }) => {
  const isPositive = change >= 0;
  
  return (
    <button
      onClick={() => onClick(ticker)}
      className="stat-card group text-left w-full hover:scale-105 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono font-bold text-lg text-white">{ticker}</span>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
          isPositive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
        }`}>
          {isPositive ? '+' : ''}{change}%
        </span>
      </div>
      <p className="text-sm text-slate-400 truncate mb-2">{name}</p>
      <p className="text-xl font-bold text-white font-mono">${price}</p>
    </button>
  );
};

const WatchlistPanel = ({ onStockClick }) => {
  const watchlist = [
    { ticker: 'AAPL', name: 'Apple Inc.', price: '189.95', change: 2.3 },
    { ticker: 'GOOGL', name: 'Alphabet Inc.', price: '141.80', change: -0.8 },
    { ticker: 'MSFT', name: 'Microsoft Corp.', price: '378.91', change: 1.5 },
    { ticker: 'TSLA', name: 'Tesla Inc.', price: '242.84', change: 3.7 },
    { ticker: 'NVDA', name: 'NVIDIA Corp.', price: '495.22', change: 5.2 },
    { ticker: 'META', name: 'Meta Platforms', price: '338.57', change: -1.2 },
  ];

  return (
    <div className="card-glass">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
          <h3 className="font-bold text-white">Watchlist</h3>
        </div>
        <button className="text-xs text-slate-400 hover:text-accent transition-colors">
          Edit
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {watchlist.map((stock) => (
          <StockCard
            key={stock.ticker}
            {...stock}
            onClick={onStockClick}
          />
        ))}
      </div>
    </div>
  );
};

export default WatchlistPanel;
