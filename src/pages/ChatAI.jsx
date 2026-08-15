import { useState, useRef, useEffect } from 'react';
import { chatWithAI } from '../services/api';

// Icons — now accept & apply className so size/color overrides at call sites
// actually work (previously they were declared but silently ignored).
const SendIcon = ({ className = 'w-5 h-5' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="22" y1="2" x2="11" y2="13"/>
      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
);

const BotIcon = ({ className = 'w-6 h-6' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/>
      <circle cx="9" cy="13" r="1"/>
      <circle cx="15" cy="13" r="1"/>
    </svg>
);

const UserIcon = ({ className = 'w-6 h-6' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
);

const CopyIcon = ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="9" y="9" width="13" height="13" rx="2"/>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
);

const CheckIcon = ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
);

export default function ChatAI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 150) + 'px';
  }, [input]);

  const getTimestamp = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const sendMessage = async (overrideInput) => {
    const text = (overrideInput ?? input).trim();
    if (!text || loading) return;

    setMessages(prev => [...prev, { role: 'user', content: text, timestamp: getTimestamp() }]);
    setInput('');
    setLoading(true);

    try {
      const res = await chatWithAI(text);
      setMessages(prev => [...prev, { role: 'ai', content: res.data.response, timestamp: getTimestamp() }]);
    } catch {
      setMessages(prev => [...prev, { role: 'ai', content: 'Something went wrong. Please try again.', timestamp: getTimestamp() }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleCopy = async (content, index) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch { /* empty */ }
  };

  const suggestions = [
    'Explain useEffect hook',
    'Fix my async/await bug',
    'Write a REST API endpoint',
  ];

  return (
      <div className="flex flex-col h-[calc(100vh-56px)] bg-[var(--color-canvas)]">
        {/* Messages Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">

            {/* Empty State */}
            {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center py-16 sm:py-24 text-center space-y-6">
                  <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[var(--color-match)] to-[var(--color-signal)] flex items-center justify-center shadow-2xl">
                    <BotIcon className="w-12 h-12 text-white" />
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
                      How can I help you today?
                    </h2>
                    <p className="text-[var(--color-muted)] max-w-md">
                      I can help you write code, debug issues, or explain programming concepts.
                    </p>
                  </div>

                  {/* Suggestions */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl pt-4">
                    {suggestions.map((text, i) => (
                        <button
                            key={i}
                            onClick={() => sendMessage(text)}
                            className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-left hover:border-[var(--color-signal)] hover:bg-[var(--color-surface-hover)] transition-all group"
                        >
                          <p className="text-sm text-[var(--color-muted)] group-hover:text-[var(--color-ink)] font-medium line-clamp-2">
                            {text}
                          </p>
                        </button>
                    ))}
                  </div>
                </div>
            )}

            {/* Messages */}
            {messages.map((m, i) => (
                <div
                    key={i}
                    className={`flex gap-3 sm:gap-4 mb-4 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {/* Avatar */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
                ${m.role === 'ai'
                      ? 'bg-gradient-to-br from-[var(--color-match)] to-[var(--color-signal)]'
                      : 'bg-[var(--color-surface-hover)] border border-[var(--color-border)]'
                  }`}
                  >
                    {m.role === 'ai'
                        ? <BotIcon className="w-5 h-5 text-white" />
                        : <UserIcon className="w-5 h-5 text-[var(--color-muted)]" />
                    }
                  </div>

                  {/* Content */}
                  <div className={`flex-1 max-w-[80%] sm:max-w-[75%] space-y-1 ${m.role === 'user' ? 'text-right' : ''}`}>
                    <div
                        className={`inline-block px-4 py-3 rounded-2xl text-sm sm:text-base leading-relaxed whitespace-pre-wrap
                    ${m.role === 'user'
                            ? 'bg-gradient-to-r from-[var(--color-match)] to-[var(--color-signal)] text-white rounded-tr-sm'
                            : 'bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-ink)] rounded-tl-sm'
                        }`}
                    >
                      {m.content}
                    </div>

                    <div className={`flex items-center gap-2 px-1 ${m.role === 'user' ? 'justify-end' : ''}`}>
                      <span className="text-xs text-[var(--color-faint)]">{m.timestamp}</span>
                      {m.role === 'ai' && (
                          <button
                              onClick={() => handleCopy(m.content, i)}
                              aria-label={copiedIndex === i ? 'Copied' : 'Copy message'}
                              className={`p-1 rounded transition-colors ${
                                  copiedIndex === i
                                      ? 'text-[var(--color-merge)]'
                                      : 'text-[var(--color-faint)] hover:text-[var(--color-muted)]'
                              }`}
                          >
                            {copiedIndex === i ? <CheckIcon /> : <CopyIcon />}
                          </button>
                      )}
                    </div>
                  </div>
                </div>
            ))}

            {/* Loading */}
            {loading && (
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--color-match)] to-[var(--color-signal)] flex items-center justify-center flex-shrink-0">
                    <BotIcon className="w-5 h-5 text-white" />
                  </div>
                  <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl rounded-tl-sm px-5 py-4">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 bg-[var(--color-signal)] rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-2 h-2 bg-[var(--color-match)] rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-2 h-2 bg-[var(--color-signal)] rounded-full animate-bounce" />
                    </div>
                  </div>
                </div>
            )}

            <div ref={bottomRef} />
          </div>
        </main>

        {/* Input Area */}
        <footer className="p-3 sm:p-6 flex-shrink-0">
          <div className="max-w-3xl mx-auto">
            <div className="relative bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl focus-within:border-[var(--color-signal)] focus-within:ring-1 focus-within:ring-[var(--color-signal)]/20 transition-all">
            <textarea
                ref={textareaRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Message DevAI..."
                rows={1}
                className="w-full bg-transparent outline-none resize-none text-[var(--color-ink)] placeholder-[var(--color-faint)] px-4 py-3 pr-14 max-h-40"
                style={{ minHeight: '48px' }}
            />
              <button
                  onClick={() => sendMessage()}
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="absolute right-2 bottom-2 w-10 h-10 rounded-xl bg-gradient-to-r from-[var(--color-match)] to-[var(--color-signal)] flex items-center justify-center text-white hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <SendIcon />
              </button>
            </div>
            <p className="text-center text-xs text-[var(--color-faint)] mt-2">
              AI can make mistakes. Consider checking important information.
            </p>
          </div>
        </footer>
      </div>
  );
}