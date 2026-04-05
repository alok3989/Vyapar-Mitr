import { useState, useRef, useEffect } from 'react';
import { Send, Mic, MoreVertical, Phone, Video } from 'lucide-react';
import clsx from 'clsx';

const INITIAL_MESSAGES = [
  { id: 1, text: 'Hello! Welcome to Vyapar-Mitr support.', sender: 'bot', time: '10:00 AM' },
  { id: 2, text: 'How can we help you today?', sender: 'bot', time: '10:00 AM' },
  { id: 3, text: 'Hi, I have a question about my recent order.', sender: 'user', time: '10:05 AM' },
  { id: 4, text: 'Sure, please provide your order ID.', sender: 'bot', time: '10:06 AM' },
];

export default function WhatsAppSimulator({ onKeywordMatch }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMsgText = inputText.trim();
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newUserMsg = {
      id: Date.now(),
      text: newMsgText,
      sender: 'user',
      time: timeString,
    };

    setMessages(prev => [...prev, newUserMsg]);
    setInputText('');
    
    // Check for keywords
    const lowerText = newMsgText.toLowerCase();
    const keywords = ['purchase', 'order', 'payment'];
    const foundKeyword = keywords.find(k => lowerText.includes(k));

    if (foundKeyword) {
      onKeywordMatch(foundKeyword, newMsgText);
    }

    // Simulate API Call delay
    setIsTyping(true);
    console.log(`[API MOCK] POST /api/chat - Request payload: { message: "${newMsgText}" }`);
    
    setTimeout(() => {
      let botReply = 'Thank you for your message. An agent will be with you shortly.';
      
      if (foundKeyword === 'purchase' || foundKeyword === 'order') {
        botReply = 'Your order has been recorded successfully! Real-time dashboard updated.';
      } else if (foundKeyword === 'payment') {
        botReply = 'We have confirmed your payment. Thank you for your business!';
      }

      console.log(`[API MOCK] 200 OK - Response received: { reply: "${botReply}" }`);
      
      const newBotMsg = {
        id: Date.now() + 1,
        text: botReply,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, newBotMsg]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000); // 1.5s - 2.5s delay
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="w-[320px] h-[600px] bg-chat-bg rounded-[30px] border-[8px] border-slate-800 shadow-2xl flex flex-col overflow-hidden relative font-sans">
      
      {/* WhatsApp Header */}
      <div className="bg-whatsapp-dark text-white px-4 py-3 flex items-center justify-between shadow-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center overflow-hidden">
            <img src="https://ui-avatars.com/api/?name=Vyapar+Mitr&background=25d366&color=fff" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div>
            <h3 className="font-semibold text-[15px] leading-tight">Vyapar-Mitr Support</h3>
            <p className="text-xs text-white/80">online</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-white">
          <Video className="w-5 h-5 cursor-pointer" />
          <Phone className="w-5 h-5 cursor-pointer" />
          <MoreVertical className="w-5 h-5 cursor-pointer" />
        </div>
      </div>

      {/* Chat Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("https://w0.peakpx.com/wallpaper/508/606/HD-wallpaper-whatsapp-background-solid-color-pattern.jpg")', backgroundSize: 'cover' }}></div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 z-10 scrollbar-hide">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={clsx(
              "max-w-[85%] rounded-lg p-2.5 shadow-sm text-[14.5px] leading-snug animate-in fade-in slide-in-from-bottom-2 duration-300",
              msg.sender === 'user' 
                ? "bg-message-sent self-end rounded-tr-none text-slate-800" 
                : "bg-message-received self-start rounded-tl-none text-slate-800"
            )}
          >
            <p>{msg.text}</p>
            <span className="text-[10px] text-slate-500 float-right mt-1 ml-3 select-none">
              {msg.time}
            </span>
          </div>
        ))}
        {isTyping && (
          <div className="bg-message-received self-start rounded-lg rounded-tl-none p-3 shadow-sm flex items-center gap-1.5 animate-in fade-in max-w-[80px]">
            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-[#f0f2f5] p-2 flex items-center justify-between z-10">
        <div className="flex-1 bg-white rounded-full flex items-center px-4 py-2 mx-2">
          <input 
            type="text" 
            placeholder="Type a message" 
            className="flex-1 bg-transparent outline-none text-[15px] placeholder-slate-500 text-slate-800"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
        
        {inputText.trim() ? (
          <button 
            onClick={handleSend}
            className="w-10 h-10 rounded-full bg-whatsapp text-white flex items-center justify-center shrink-0 hover:bg-whatsapp-dark transition-colors active:scale-95"
          >
            <Send className="w-5 h-5 ml-0.5" />
          </button>
        ) : (
          <button className="w-10 h-10 rounded-full bg-whatsapp text-white flex items-center justify-center shrink-0 hover:bg-whatsapp-dark transition-colors">
            <Mic className="w-5 h-5" />
          </button>
        )}
      </div>

    </div>
  );
}
