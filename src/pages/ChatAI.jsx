import { useState } from 'react';
import { chatWithAI } from '../services/api';

export default function ChatAI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await chatWithAI(input);
      const aiMessage = { role: 'ai', content: res.data.response };
      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'ai', content: 'Something went wrong.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') sendMessage();
  };

  return (
    <div className="max-w-2xl mx-auto p-6 h-screen flex flex-col">
      <h2 className="text-2xl font-bold mb-4 text-white">AI Chat</h2>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-gray-900 rounded-xl p-4 flex flex-col gap-3 mb-4">
        {messages.length === 0 && (
          <p className="text-gray-500 text-center mt-10">Ask me anything...</p>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm leading-relaxed
              ${m.role === 'user'
                ? 'bg-blue-600 text-white self-end rounded-br-none'
                : 'bg-gray-700 text-gray-100 self-start rounded-bl-none'
              }`}
          >
            {m.content}
          </div>
        ))}
        {loading && (
          <div className="self-start bg-gray-700 text-gray-400 px-4 py-2 rounded-2xl text-sm animate-pulse">
            Thinking...
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask something..."
          className="flex-1 bg-gray-800 text-white placeholder-gray-500 px-4 py-3 rounded-xl border border-gray-700 focus:outline-none focus:border-blue-500"
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-medium transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
}

