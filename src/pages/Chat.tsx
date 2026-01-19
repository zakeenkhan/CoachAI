import React, { useState, useRef, useEffect } from 'react';
import { Bookmark } from 'lucide-react';
import { toast } from 'react-toastify';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ChatMessage from '../components/ChatMessage';
import ChatInput from '../components/ChatInput';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  isTyping?: boolean;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI career coach. I'm here to help you discover your purpose and build your dream career. What career goals, skills, or industries would you like to explore today?",
      isUser: false,
      timestamp: new Date(),
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const safelyExtractText = (data: any): string | null => {
    if (data == null) return null;
    if (typeof data === 'string') return data;
    if (typeof data === 'number' || typeof data === 'boolean') return String(data);

    // If it's an array, try to find text inside elements
    if (Array.isArray(data)) {
      for (const item of data) {
        const t = safelyExtractText(item);
        if (t) return t;
      }
      return null;
    }

    // If it's an object, check common keys, including OpenAI-like shapes
    const tryKeys = ['response', 'message', 'data', 'output', 'text', 'result', 'answer', 'reply', 'body', 'content'];
    for (const key of tryKeys) {
      if (key in data) {
        const val = (data as any)[key];
        const extracted = safelyExtractText(val);
        if (extracted) return extracted;
      }
    }

    // OpenAI-style choices
    if ('choices' in data && Array.isArray(data.choices)) {
      let joined = '';
      for (const c of data.choices) {
        if (typeof c === 'string') {
          joined += c;
        } else if (c.text) {
          joined += c.text;
        } else if (c.message?.content) {
          joined += c.message.content;
        } else if (c.delta?.content) {
          joined += c.delta.content;
        }
      }
      if (joined.trim()) return joined.trim();
    }

    // Try introspecting nested objects
    for (const [, val] of Object.entries(data)) {
      const extracted = safelyExtractText(val);
      if (extracted) return extracted;
    }

    return null;
  };

  const sendToWebhook = async (userMessage: string): Promise<string> => {
    try {
      const response = await fetch('https://nust.app.n8n.cloud/webhook-test/zakeen', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const contentType = response.headers.get('content-type') || '';

      // Try to parse JSON responses first
      if (contentType.includes('application/json')) {
        const data = await response.json();
        const extracted = safelyExtractText(data);
        if (extracted) return extracted;
      } else {
        // Try to read as text when not JSON
        const text = await response.text();
        if (text && text.trim().length > 0) return text.trim();
      }

      // As a last attempt, try parsing body as JSON even if header is missing/misconfigured
      try {
        const dataFallback = await response.clone().json();
        const extracted = safelyExtractText(dataFallback);
        if (extracted) return extracted;
      } catch {
        // ignore
      }

      // Default fallback message when no useful payload found
      return "I understand your career question. Let me provide you with some personalized guidance based on your goals.";
    } catch (error) {
      console.error('Webhook error:', error);
      throw new Error('Unable to connect to career coaching service. Please try again.');
    }
  };

  const handleSendMessage = async (messageText: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const aiResponse = await sendToWebhook(messageText);

      const aiId = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

      const aiMessage: Message = {
        id: aiId,
        text: aiResponse,
        isUser: false,
        timestamp: new Date(),
        isTyping: true,
      };

      setMessages(prev => [...prev, aiMessage]);

      // Calculate typing duration based on message length to match ChatMessage animation speed (approx 28ms per char)
      const perCharMs = 28;
      const minDuration = 600; // ensure minimum time for short messages
      const maxDuration = 12000; // cap maximum
      const typingDuration = Math.min(Math.max(aiResponse.length * perCharMs + 300, minDuration), maxDuration);

      // After typing finishes, flip isTyping to false so message is considered final (removes cursor/pulse)
      setTimeout(() => {
        setMessages(prev =>
          prev.map(m => (m.id === aiId ? { ...m, isTyping: false } : m))
        );
      }, typingDuration);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: error instanceof Error ? error.message : "Sorry, I'm having trouble connecting right now. Please try again in a moment.",
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, errorMessage]);
      toast.error('Connection error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const saveMessage = (messageId: string) => {
    const message = messages.find(m => m.id === messageId);
    if (message && !message.isUser) {
      const savedMessages = JSON.parse(localStorage.getItem('savedAdvice') || '[]');
      const newSavedMessage = {
        id: messageId,
        text: message.text,
        timestamp: message.timestamp,
      };

      localStorage.setItem('savedAdvice', JSON.stringify([...savedMessages, newSavedMessage]));
      toast.success('Advice saved to your dashboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-amber-100 to-amber-200 flex flex-col">
      <Header />

      <main className="flex-1 flex flex-col max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg flex flex-col h-[calc(100vh-200px)]">
          {/* Chat Header */}
          <div className="p-6 border-b border-slate-200">
            <h1 className="text-2xl font-bold text-slate-900">Career Coaching Chat</h1>
            <p className="text-slate-600 mt-1">Get personalized guidance for your professional journey</p>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((message) => (
              <div key={message.id} className="relative group">
                <ChatMessage
                  message={message.text}
                  isUser={message.isUser}
                  isTyping={message.isTyping}
                />
                {!message.isUser && (
                  <button
                    onClick={() => saveMessage(message.id)}
                    className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-amber-700 transition-all"
                    aria-label="Save advice"
                  >
                    <Bookmark className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center space-x-2 text-slate-500">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                <span className="text-sm">AI is thinking...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div className="p-6 border-t border-slate-200">
            <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}