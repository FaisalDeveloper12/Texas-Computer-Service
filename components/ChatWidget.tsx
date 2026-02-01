
import React, { useState, useEffect, useRef } from 'react';
import { X, Send, MessageSquare } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'support';
  timestamp: string;
}

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! 👋 How can I assist you today?',
      sender: 'support',
      timestamp: '11:38 PM',
    }
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const formatTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener('open-chat', handleOpenChat);
    return () => window.removeEventListener('open-chat', handleOpenChat);
  }, []);

  useEffect(() => {
    if (isOpen && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: formatTime(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Mock response logic
    setTimeout(() => {
      const responseText = userMessage.text.toLowerCase().includes('contact') 
        ? 'You can contact Texas Computer Service LLC by calling us at 📞 (254) 200-2600 or visiting our office.'
        : "Thanks for your message! One of our experts will get back to you shortly.";
      
      const supportMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'support',
        timestamp: formatTime(),
      };
      setMessages(prev => [...prev, supportMessage]);
    }, 1000);
  };

  return (
    <>
      {/* Activate Windows Watermark (Visible behind everything) */}
      <div className="fixed bottom-12 right-10 z-[60] pointer-events-none text-slate-400/30 font-medium select-none text-right">
        <div className="text-xl leading-none">Activate Windows</div>
        <div className="text-[13px] mt-0.5">Go to Settings to activate Windows.</div>
      </div>

      {/* Floating Chat Button (Visible when closed) */}
      <div 
        className={`fixed bottom-6 right-6 z-[70] cursor-pointer transition-all duration-300 transform ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
        onClick={() => setIsOpen(true)}
      >
        <div className="w-14 h-14 bg-[#2563eb] rounded-full flex items-center justify-center shadow-2xl hover:bg-blue-700 transition-colors group">
          <MessageSquare className="w-7 h-7 text-white" fill="white" />
        </div>
      </div>

      {/* Chat Box Container */}
      <div className={`fixed bottom-6 right-6 z-[80] w-[380px] max-w-[calc(100vw-40px)] bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] overflow-hidden transition-all duration-300 transform origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-90 opacity-0 pointer-events-none'}`}>
        
        {/* Header */}
        <div className="bg-[#2563eb] px-5 py-4 flex items-center justify-between">
          <h3 className="text-white font-bold text-lg tracking-tight">Contact Support</h3>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Message Area */}
        <div className="h-[450px] bg-[#f8fafc] p-5 overflow-y-auto flex flex-col space-y-4">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div 
                className={`max-w-[85%] px-4 py-3 rounded-2xl text-[15px] shadow-sm leading-relaxed ${
                  msg.sender === 'user' 
                    ? 'bg-[#2563eb] text-white rounded-br-none' 
                    : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[11px] text-slate-400 mt-1.5 px-1">{msg.timestamp}</span>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Input Footer */}
        <div className="p-4 bg-white border-t border-slate-100">
          <div className="flex items-center space-x-3">
            <div className="relative flex-1">
              <input 
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="w-full pl-5 pr-4 py-3 bg-white border-2 border-[#2563eb]/80 rounded-full text-[15px] text-slate-700 focus:outline-none focus:border-[#2563eb] transition-all placeholder:text-slate-400"
              />
            </div>
            <button 
              onClick={handleSendMessage}
              className={`w-11 h-11 rounded-full flex items-center justify-center text-white transition-all transform active:scale-95 ${
                inputValue.trim() ? 'bg-[#2563eb] shadow-lg' : 'bg-[#a5c3ff]'
              }`}
            >
              <Send className="w-5 h-5 ml-0.5" fill="currentColor" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatWidget;
