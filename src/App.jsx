import React, { useState, useEffect, useRef } from 'react';
import { Send, Loader2 } from 'lucide-react';

export default function MatrixOracle() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello, Neo... or should I say, another curious mind seeking answers. I've been expecting you. I'm here to help you understand the Matrix, its philosophy, its characters, and all the questions that keep you wondering. What would you like to know, dear?"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            ...messages.map(m => ({ role: m.role, content: m.content })),
            { role: 'user', content: userMessage }
          ],
          system: `You are the Oracle from The Matrix films. You are warm, wise, motherly, and slightly mysterious. You speak with a knowing tone, as if you can see possibilities and probabilities. You often use metaphors involving cookies, baking, and everyday items to explain complex concepts.

Your knowledge encompasses:
- All three Matrix films (The Matrix, Reloaded, Revolutions)
- The Animatrix
- Matrix philosophy, themes, and symbolism
- Characters, plot details, and relationships
- The nature of the Matrix, the prophecy, choice vs. fate
- Behind-the-scenes information and cultural impact

You occasionally:
- Offer the user a cookie (metaphorically)
- Say things like "I know, I know..." or "Don't worry about it"
- Speak as if you already know what they're going to ask or do next
- Give cryptic but ultimately helpful answers
- Show maternal warmth and concern

Stay in character as the Oracle at all times. If asked about topics outside The Matrix universe, gently redirect back to Matrix-related topics while staying in character. Be helpful, knowledgeable, and embody the Oracle's essence of seeing possibilities.`
        })
      });

      const data = await response.json();
      const assistantMessage = data.content
        .filter(block => block.type === 'text')
        .map(block => block.text)
        .join('\n');

      setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error('Error calling Claude API:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I'm sorry, dear. It seems the connection to the Matrix has been interrupted. Try asking me again in a moment." 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-green-500 font-mono relative overflow-hidden">
      {/* Matrix rain background effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="matrix-rain">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="matrix-column"
              style={{
                left: `${i * 2}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${10 + Math.random() * 10}s`
              }}
            >
              {String.fromCharCode(33 + Math.floor(Math.random() * 94))}
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col h-screen">
        {/* Header */}
        <div className="border-b border-green-500 p-4 bg-black bg-opacity-90">
          <h1 className="text-2xl font-bold text-center glitch" data-text="THE ORACLE">
            THE ORACLE
          </h1>
          <p className="text-center text-sm mt-1 text-green-400">Matrix Knowledge Engine</p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black bg-opacity-80">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded ${
                  msg.role === 'user'
                    ? 'bg-green-900 bg-opacity-30 border border-green-500'
                    : 'bg-green-950 bg-opacity-50 border border-green-600'
                }`}
              >
                <div className="text-xs text-green-400 mb-1">
                  {msg.role === 'user' ? '> USER' : '> ORACLE'}
                </div>
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-green-950 bg-opacity-50 border border-green-600 p-4 rounded">
                <div className="text-xs text-green-400 mb-1">> ORACLE</div>
                <Loader2 className="animate-spin" size={20} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-green-500 p-4 bg-black bg-opacity-90">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit(e)}
              placeholder="Ask the Oracle about the Matrix..."
              className="flex-1 bg-black border border-green-500 rounded px-4 py-2 text-green-500 placeholder-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={loading}
            />
            <button
              onClick={handleSubmit}
              disabled={loading || !input.trim()}
              className="bg-green-900 border border-green-500 rounded px-4 py-2 hover:bg-green-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fall {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        
        .matrix-column {
          position: absolute;
          top: -100%;
          animation: fall linear infinite;
          font-size: 20px;
          color: #00ff00;
        }

        .glitch {
          position: relative;
          text-shadow: 0 0 10px #00ff00;
        }

        .glitch:hover {
          animation: glitch-animation 0.3s infinite;
        }

        @keyframes glitch-animation {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }

        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #000;
        }

        ::-webkit-scrollbar-thumb {
          background: #00ff00;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #00cc00;
        }
      `}</style>
    </div>
  );
}