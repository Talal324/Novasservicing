import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendMessage, initializeChat } from '../services/geminiService';
import { ChatMessage, LoadingState } from '../types';

const AIConsultant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initial greeting
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        { role: 'model', text: "Hi there! I'm the Novus project consultant. Are you looking for Video Production or Design services today?" }
      ]);
      initializeChat();
    }
  }, [isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoadingState(LoadingState.LOADING);

    try {
      const streamResult = await sendMessage(userMsg);
      
      let fullResponse = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]); // Placeholder

      for await (const chunk of streamResult) {
        const chunkText = chunk.text;
        fullResponse += chunkText;
        
        // Update the last message with the accumulating text
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'model', text: fullResponse };
          return newMessages;
        });
      }
      
      setLoadingState(LoadingState.SUCCESS);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting to the server right now. Please try again later." }]);
      setLoadingState(LoadingState.ERROR);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-[#5C258D] to-[#00FFC2] p-4 rounded-full shadow-lg hover:shadow-[0_0_20px_rgba(92,37,141,0.5)] transition-all"
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <MessageSquare className="text-white w-6 h-6" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-[90vw] md:w-[400px] h-[500px] bg-[#1e293b] rounded-2xl shadow-2xl border border-white/10 z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#0B132B] p-4 border-b border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#00FFC2]/20 flex items-center justify-center">
                  <Bot size={18} className="text-[#00FFC2]" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Novus AI Consultant</h3>
                  <p className="text-xs text-green-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span> Online
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#111827]">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-[#5C258D] text-white rounded-tr-sm' 
                      : 'bg-[#1f2937] text-gray-200 border border-gray-700 rounded-tl-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
              {loadingState === LoadingState.LOADING && messages[messages.length - 1].role === 'user' && (
                <div className="flex justify-start">
                  <div className="bg-[#1f2937] p-3 rounded-2xl rounded-tl-sm">
                    <Loader2 className="w-4 h-4 text-[#00FFC2] animate-spin" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-[#0B132B] border-t border-white/5">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ask about our services..."
                  className="w-full bg-[#1e293b] text-white rounded-lg pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#00FFC2]"
                />
                <button 
                  onClick={handleSend}
                  disabled={loadingState === LoadingState.LOADING || !input.trim()}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 bg-[#00FFC2] rounded-md text-[#0B132B] hover:bg-white disabled:opacity-50 disabled:hover:bg-[#00FFC2] transition-colors"
                >
                  <Send size={16} />
                </button>
              </div>
              <p className="text-xs text-gray-600 mt-2 text-center">
                AI can make mistakes. Please review final details with a human.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIConsultant;