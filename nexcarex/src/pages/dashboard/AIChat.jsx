import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import GlassCard from '../../components/shared/GlassCard';
import { mockChatHistory, mockAIResponses } from '../../data/mockData';
import { Send, Mic, Heart, Zap } from 'lucide-react';

const getAIResponse = (message, user) => {
  const lower = message.toLowerCase();
  if (lower.includes('medicine') || lower.includes('pill') || lower.includes('drug')) return mockAIResponses.medicine(user);
  if (lower.includes('appointment') || lower.includes('doctor')) return mockAIResponses.appointment();
  if (lower.includes('health') || lower.includes('score')) return mockAIResponses.health(user);
  if (lower.includes('what should') || lower.includes('what to do') || lower.includes('next')) return mockAIResponses['what should']();
  return mockAIResponses.default();
};

const quickPrompts = [
  { label: 'Did I take medicine?', icon: '💊' },
  { label: 'Next appointment?', icon: '🏥' },
  { label: 'My health score?', icon: '❤️' },
  { label: 'What should I do now?', icon: '📋' },
];

const AIChat = () => {
  const { user } = useAuth();
  const { darkMode } = useApp();
  const [messages, setMessages] = useState(mockChatHistory);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);
  const text = darkMode ? 'text-white' : 'text-gray-900';
  const sub = darkMode ? 'text-gray-400' : 'text-gray-500';

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = async (msg) => {
    const content = msg || input.trim();
    if (!content) return;
    setInput('');

    const userMsg = { id: Date.now(), role: 'user', message: content, time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMsg]);
    setTyping(true);

    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));
    setTyping(false);

    const aiResponse = getAIResponse(content, user);
    const aiMsg = { id: Date.now() + 1, role: 'ai', message: aiResponse, time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, aiMsg]);
  };

  return (
    <div className="space-y-4 h-full">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>AI Health Assistant</h1>
        <p className={`text-sm mt-1 ${sub}`}>Ask me anything about your health, medicines, or daily routine</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-4">
        {/* Sidebar - quick info */}
        <div className="space-y-4">
          <GlassCard hover={false}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 gradient-primary rounded-xl flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" fill="white" />
              </div>
              <div>
                <p className={`text-xs font-bold ${text}`}>NexCareX AI</p>
                <p className="text-xs text-emerald-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full inline-block" />
                  Online
                </p>
              </div>
            </div>
            <p className={`text-xs ${sub} leading-relaxed`}>
              I'm powered by advanced NLP and have access to your health records, schedule, and daily logs.
            </p>
          </GlassCard>

          <GlassCard hover={false}>
            <p className={`text-xs font-bold ${text} mb-3`}>Quick Questions</p>
            <div className="space-y-2">
              {quickPrompts.map(p => (
                <button key={p.label} onClick={() => sendMessage(p.label)}
                  className={`w-full text-left flex items-center gap-2 p-2 rounded-xl text-xs transition-colors ${
                    darkMode ? 'bg-white/5 hover:bg-white/10 text-gray-300' : 'bg-gray-50 hover:bg-gray-100 text-gray-600'
                  }`}>
                  <span>{p.icon}</span> {p.label}
                </button>
              ))}
            </div>
          </GlassCard>

          <GlassCard hover={false}>
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-yellow-500" />
              <p className={`text-xs font-bold ${text}`}>AI Capabilities</p>
            </div>
            <div className="space-y-1.5">
              {['Medicine tracking', 'Schedule lookup', 'Health analysis', 'Mood insights', 'Risk alerts'].map(cap => (
                <div key={cap} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                  <span className={`text-xs ${sub}`}>{cap}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Chat window */}
        <div className="lg:col-span-3">
          <GlassCard hover={false} className="flex flex-col" style={{ height: '560px' }}>
            {/* Chat header */}
            <div className={`flex items-center gap-3 pb-4 mb-4 border-b ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" fill="white" />
              </div>
              <div>
                <p className={`font-bold ${text}`}>NexCareX AI Assistant</p>
                <p className="text-xs text-emerald-500">Always here for you</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-hide">
              {messages.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'ai' && (
                    <div className="w-8 h-8 gradient-primary rounded-xl flex items-center justify-center mr-2 flex-shrink-0 self-end">
                      <Heart className="w-4 h-4 text-white" fill="white" />
                    </div>
                  )}
                  <div className={`max-w-[75%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                    <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'gradient-primary text-white rounded-br-sm'
                        : darkMode
                          ? 'bg-white/10 text-white rounded-bl-sm'
                          : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                    }`}>
                      {msg.message}
                    </div>
                    <span className={`text-xs mt-1 ${sub}`}>{msg.time}</span>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              <AnimatePresence>
                {typing && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-end gap-2"
                  >
                    <div className="w-8 h-8 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Heart className="w-4 h-4 text-white" fill="white" />
                    </div>
                    <div className={`px-4 py-3 rounded-2xl rounded-bl-sm ${darkMode ? 'bg-white/10' : 'bg-gray-100'}`}>
                      <div className="flex gap-1 items-center">
                        {[0, 1, 2].map(i => (
                          <motion.div key={i} animate={{ y: [-3, 3, -3] }}
                            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                            className={`w-2 h-2 rounded-full ${darkMode ? 'bg-gray-400' : 'bg-gray-400'}`}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={endRef} />
            </div>

            {/* Input */}
            <div className={`mt-4 pt-4 border-t ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
              <div className={`flex items-center gap-3 p-2 rounded-2xl ${darkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                  placeholder="Ask me about your health..."
                  className={`flex-1 bg-transparent outline-none text-sm px-2 ${text}`}
                />
                <button className={`p-2 rounded-xl transition-colors ${darkMode ? 'text-gray-400 hover:bg-white/10' : 'text-gray-400 hover:bg-gray-200'}`}>
                  <Mic className="w-4 h-4" />
                </button>
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim()}
                  className="p-2 rounded-xl gradient-primary text-white disabled:opacity-40 transition-opacity"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
