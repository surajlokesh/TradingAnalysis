import React from 'react';

const MarketOverview = () => {
  const indices = [
    { name: 'S&P 500', value: '4,567.18', change: '+0.85%', positive: true },
    { name: 'Dow Jones', value: '35,431.23', change: '+0.42%', positive: true },
    { name: 'NASDAQ', value: '14,258.49', change: '-0.23%', positive: false },
  ];

  return (
    <div className="card-glass">
      <div className="flex items-center gap-2 mb-4">
        <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="font-bold text-white">Market Overview</h3>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        {indices.map((index) => (
          <div key={index.name} className="text-center">
            <p className="text-xs text-slate-400 mb-1">{index.name}</p>
            <p className="text-lg font-bold text-white font-mono">{index.value}</p>
            <p className={`text-xs font-semibold ${
              index.positive ? 'text-emerald-400' : 'text-rose-400'
            }`}>
              {index.change}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketOverview;
