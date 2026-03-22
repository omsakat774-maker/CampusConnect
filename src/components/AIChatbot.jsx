import { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot } from 'lucide-react';

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Hi there! I am Campus AI. How can I assist you today? 🍯' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    const userMsg = input;
    setInput('');
    
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'ai', content: data.reply || 'Sorry, I encountered an error.' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: 'Connection error. Is the backend running?' }]);
    }
  };

  return (
    <>
      <button 
        className={`fixed bottom-6 right-6 p-4 bg-primary text-black rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all z-50 flex items-center justify-center ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
        onClick={() => setIsOpen(true)}
      >
        <MessageSquare size={28} />
      </button>

      <div className={`fixed bottom-6 right-6 w-[90vw] md:w-[400px] h-[600px] max-h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 transition-all duration-300 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>
        {/* Header */}
        <div className="bg-primary text-black p-4 flex justify-between items-center shadow-sm z-10">
          <div className="flex items-center space-x-3">
            <div className="bg-white p-2 rounded-full shadow-sm">
              <Bot size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg tracking-tight">Campus AI</h3>
              <span className="text-xs font-bold flex items-center text-black/80">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse border border-white"></span> Online
              </span>
            </div>
          </div>
          <button className="text-black/70 hover:text-black hover:bg-black/10 p-2 rounded-full transition-colors" onClick={() => setIsOpen(false)}>
            <X size={24} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto bg-gray-50 flex flex-col space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-5 py-3 shadow-sm text-sm ${
                msg.role === 'user' 
                  ? 'bg-primary text-black rounded-br-none font-medium' 
                  : 'bg-white text-textPrimary rounded-bl-none border border-gray-100'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <form className="p-4 bg-white border-t border-gray-100 flex items-center space-x-2" onSubmit={handleSend}>
          <input 
            type="text" 
            placeholder="Type your message..." 
            className="flex-1 border-0 bg-gray-50 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all font-medium"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="p-3 bg-primary text-black rounded-full hover:bg-yellow-400 hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100 shadow-sm border border-yellow-500" disabled={!input.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </>
  );
}
