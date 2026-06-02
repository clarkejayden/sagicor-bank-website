import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

export function LiveChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hello! Welcome to Sagicor Bank. How can we help you today?' },
  ]);
  const [input, setInput] = useState('');
  const messagesEnd = useRef(null);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: userMsg },
      {
        from: 'bot',
        text: 'Thank you for your message. A representative will be with you shortly. For urgent matters, call 888-SAGICOR (724-4267).',
      },
    ]);
    setInput('');
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-40 min-w-[56px] min-h-[56px] rounded-full bg-primary text-white shadow-lg hover:bg-teal-700 transition-all flex items-center justify-center group ${
          open ? 'scale-0' : 'scale-100'
        }`}
        aria-label="Chat with us"
        title="Chat with Us"
      >
        <MessageCircle size={28} />
        <span className="absolute right-full mr-3 px-3 py-1.5 bg-neutral-dark text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with Us
        </span>
      </button>

      {open && (
        <div
          className="fixed bottom-6 right-6 z-50 w-full max-w-sm bg-white rounded-xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
          role="dialog"
          aria-label="Live chat"
        >
          <div className="bg-primary text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-semibold">Sagicor Live Chat</p>
              <p className="text-xs text-white/80">We typically reply within minutes</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-white/20"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 h-72 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-lg text-sm ${
                    msg.from === 'user'
                      ? 'bg-primary text-white rounded-br-none'
                      : 'bg-gray-100 text-neutral-dark rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEnd} />
          </div>

          <form onSubmit={sendMessage} className="p-3 border-t flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="input-field flex-1 text-sm"
              aria-label="Chat message"
            />
            <button
              type="submit"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-primary text-white hover:bg-teal-700"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
