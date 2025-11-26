import React, { useState, useRef, useEffect } from 'react';

const ChatInterface = ({ onDataReceived }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'system', content: '👋 Hello! I\'m your Stock Analysis Assistant. Ask me about any stock like "Analyze AAPL" or "Check MSFT".' }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8004/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMsg.content }),
      });

      const data = await response.json();
      
      const botMsg = { role: 'assistant', content: data.response };
      setMessages(prev => [...prev, botMsg]);

      if (data.data) {
        onDataReceived(data.data, data.sentiment);
      }

    } catch (error) {
      console.error("Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "❌ Sorry, I encountered an error connecting to the server. Make sure the backend is running on port 8003." }]);
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    { label: 'AAPL', icon: '🍎' },
    { label: 'GOOGL', icon: '🔍' },
    { label: 'MSFT', icon: '💻' },
    { label: 'TSLA', icon: '⚡' },
  ];

  const handleQuickAction = (ticker) => {
    setInput(`Analyze ${ticker}`);
  };

  return (
    <div className="card h-[600px] flex flex-col">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-700/50">
        <div className="w-10 h-10 bg-gradient-to-br from-accent to-purple-500 rounded-xl flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">AI Analyst</h2>
          <p className="text-xs text-slate-400">Powered by StockMind</p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2 scrollbar-thin">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}>
            <div className={`max-w-[85%] p-4 rounded-2xl shadow-lg ${
              msg.role === 'user' 
                ? 'bg-gradient-to-br from-accent to-blue-500 text-white rounded-br-sm' 
                : msg.role === 'system'
                ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-slate-200 rounded-bl-sm'
                : 'bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 text-slate-200 rounded-bl-sm'
            }`}>
              <p className="text-sm leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start animate-slide-up">
            <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 text-slate-200 p-4 rounded-2xl rounded-bl-sm flex items-center gap-2">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
              <span className="text-sm">Analyzing...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="mb-3 flex gap-2 flex-wrap">
        {quickActions.map((action) => (
          <button
            key={action.label}
            onClick={() => handleQuickAction(action.label)}
            className="px-3 py-1.5 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-accent/50 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1.5"
            disabled={loading}
          >
            <span>{action.icon}</span>
            <span>{action.label}</span>
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about a stock..."
          className="input flex-1"
          disabled={loading}
        />
        <button 
          type="submit" 
          className="btn btn-primary px-6 disabled:opacity-50 disabled:cursor-not-allowed" 
          disabled={loading || !input.trim()}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;

