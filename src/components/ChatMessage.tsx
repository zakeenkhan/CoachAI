import React, { useState, useEffect } from 'react';
import { User, Bot } from 'lucide-react';

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  isTyping?: boolean;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isUser, isTyping = false }) => {
  const [displayedMessage, setDisplayedMessage] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!isUser && isTyping) {
      if (currentIndex < message.length) {
        const timer = setTimeout(() => {
          setDisplayedMessage(message.slice(0, currentIndex + 1));
          setCurrentIndex(currentIndex + 1);
        }, 28);
        return () => clearTimeout(timer);
      }
    } else {
      setDisplayedMessage(message);
    }
  }, [currentIndex, message, isUser, isTyping]);

  return (
    <div className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser ? 'bg-amber-600' : 'bg-slate-600'
      }`}>
        {isUser ? <User className="h-4 w-4 text-white" /> : <Bot className="h-4 w-4 text-white" />}
      </div>
      
      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
        isUser 
          ? 'bg-amber-600 text-white shadow-md' 
          : 'bg-white border border-slate-200 text-slate-900'
      }`}>
        <p className="text-sm whitespace-pre-wrap leading-relaxed">
          {displayedMessage}
          {!isUser && isTyping && currentIndex < message.length && (
            <span className="ml-1 inline-block animate-pulse">▍</span>
          )}
        </p>
      </div>
    </div>
  );
};

export default ChatMessage;