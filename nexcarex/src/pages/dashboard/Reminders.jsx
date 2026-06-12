import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../../components/shared/GlassCard';
import { useApp } from '../../context/AppContext';
import { Bell, AlertTriangle, Check, X, Volume2, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

const reminders = [
  { id: 1, title: 'Morning Medicine', message: 'Time to take Lisinopril 10mg', icon: '💊', priority: 'high', time: '8:00 AM', escalated: false, ignored: 0 },
  { id: 2, title: 'Breakfast Reminder', message: "Don't forget your breakfast!", icon: '🍳', priority: 'medium', time: '8:30 AM', escalated: false, ignored: 2 },
  { id: 3, title: 'Doctor Appointment', message: 'Dr. Smith at 3 PM today — leave by 2:30', icon: '🏥', priority: 'high', time: '2:00 PM', escalated: true, ignored: 0 },
  { id: 4, title: 'Afternoon Medicine', message: 'Blood Pressure Medicine (500mg)', icon: '💊', priority: 'high', time: '12:00 PM', escalated: false, ignored: 1 },
  { id: 5, title: 'Morning Walk', message: 'Your daily exercise routine', icon: '🚶', priority: 'low', time: '9:30 AM', escalated: false, ignored: 0 },
];

const priorityStyles = {
  high: { badge: 'bg-red-100 text-red-600', border: 'border-red-200', icon: '🔴' },
  medium: { badge: 'bg-yellow-100 text-yellow-600', border: 'border-yellow-200', icon: '🟡' },
  low: { badge: 'bg-green-100 text-green-600', border: 'border-green-200', icon: '🟢' },
};

const Reminders = () => {
  const { darkMode } = useApp();
  const [items, setItems] = useState(reminders);
  const [flash, setFlash] = useState(false);
  const text = darkMode ? 'text-white' : 'text-gray-900';
  const sub = darkMode ? 'text-gray-400' : 'text-gray-500';

  const confirm = (id) => {
    setItems(prev => prev.filter(r => r.id !== id));
    toast.success('Reminder confirmed ✅');
  };

  const dismiss = (id) => {
    setItems(prev => prev.map(r => r.id === id ? { ...r, ignored: r.ignored + 1 } : r));
    toast('Reminder snoozed. Will escalate if ignored again.', { icon: '⚠️' });
  };

  const triggerFlash = () => {
    setFlash(true);
    setTimeout(() => setFlash(false), 1500);
    if (window.speechSynthesis) {
      const msg = new SpeechSynthesisUtterance('Time to take your medicine!');
      msg.rate = 0.9;
      window.speechSynthesis.speak(msg);
    }
  };

  const escalated = items.filter(r => r.escalated || r.ignored >= 2);
  const normal = items.filter(r => !r.escalated && r.ignored < 2);

  return (
    <div className={`space-y-6 ${flash ? 'animate-pulse bg-yellow-100 rounded-3xl' : ''}`}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${text}`}>Smart Reminders</h1>
          <p className={`text-sm mt-1 ${sub}`}>Adaptive, intelligent reminder system</p>
        </div>
        <button onClick={triggerFlash}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-yellow-400 text-white text-sm font-semibold hover:bg-yellow-500 transition-colors">
          <Volume2 className="w-4 h-4" /> Test Alert
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Active', value: items.length, color: 'text-blue-500', bg: 'bg-blue-50', icon: Bell },
          { label: 'Escalated', value: escalated.length, color: 'text-red-500', bg: 'bg-red-50', icon: AlertTriangle },
          { label: 'Confirmed Today', value: reminders.length - items.length, color: 'text-emerald-500', bg: 'bg-emerald-50', icon: Check },
        ].map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.1}>
            <div className={`w-9 h-9 ${s.bg} rounded-xl flex items-center justify-center mb-2`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className={`text-xs ${sub}`}>{s.label}</p>
          </GlassCard>
        ))}
      </div>

      {/* Escalated */}
      {escalated.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <h2 className="font-bold text-red-500">🚨 Escalated Reminders</h2>
          </div>
          <div className="space-y-3">
            <AnimatePresence>
              {escalated.map(r => (
                <motion.div key={r.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                  <div className="border-2 border-red-400 bg-red-50 rounded-2xl p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-2xl">{r.icon}</div>
                        <div>
                          <p className="font-bold text-red-800 text-lg">{r.title}</p>
                          <p className="text-sm text-red-600">{r.message}</p>
                        </div>
                      </div>
                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">ESCALATED</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-red-500">⚠️ Family & Caregiver have been notified!</p>
                      <button onClick={() => confirm(r.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600 transition-colors">
                        <Check className="w-4 h-4" /> Confirm Done
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Active reminders */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Bell className="w-5 h-5 text-blue-500" />
          <h2 className={`font-bold ${text}`}>Active Reminders</h2>
        </div>
        <div className="space-y-3">
          <AnimatePresence>
            {normal.map(r => (
              <motion.div key={r.id} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <GlassCard hover={false} className={`border ${priorityStyles[r.priority].border}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 ${
                      r.priority === 'high' ? 'bg-red-50' : r.priority === 'medium' ? 'bg-yellow-50' : 'bg-green-50'
                    }`}>{r.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className={`font-bold ${text} text-lg`}>{r.title}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${priorityStyles[r.priority].badge}`}>
                          {priorityStyles[r.priority].icon} {r.priority}
                        </span>
                        {r.ignored > 0 && (
                          <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full font-medium">
                            ⚠️ Ignored {r.ignored}x
                          </span>
                        )}
                      </div>
                      <p className={`text-sm ${sub}`}>{r.message}</p>
                      <p className="text-xs text-gray-400 mt-1">⏰ {r.time}</p>
                    </div>
                    <div className="flex flex-col gap-2 flex-shrink-0">
                      <button onClick={() => confirm(r.id)}
                        className="flex items-center gap-1.5 px-4 py-2 gradient-primary text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity">
                        <Check className="w-4 h-4" /> Done
                      </button>
                      <button onClick={() => dismiss(r.id)}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                          darkMode ? 'bg-white/10 text-gray-300 hover:bg-white/20' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}>
                        <X className="w-4 h-4" /> Snooze
                      </button>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
          {normal.length === 0 && (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">🎉</div>
              <p className={`font-bold ${text}`}>All caught up!</p>
              <p className={`text-sm ${sub}`}>No pending reminders</p>
            </div>
          )}
        </div>
      </div>

      {/* Reminder info */}
      <GlassCard hover={false}>
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-4 h-4 text-yellow-500" />
          <h3 className={`font-bold ${text}`}>How Smart Reminders Work</h3>
        </div>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { step: '1', title: 'Smart Alert', desc: 'AI triggers at the right time based on your routine', icon: '🔔' },
            { step: '2', title: 'No Response', desc: 'Reminder repeats and increases visibility', icon: '📢' },
            { step: '3', title: 'Ignored Twice', desc: 'Caregiver and family receive notification', icon: '👨‍⚕️' },
            { step: '4', title: 'Escalated', desc: 'Marked critical, incident log generated', icon: '🚨' },
          ].map(s => (
            <div key={s.step} className={`text-center p-3 rounded-xl ${darkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
              <div className="text-2xl mb-2">{s.icon}</div>
              <p className={`text-xs font-bold ${text}`}>{s.title}</p>
              <p className={`text-xs ${sub} mt-1`}>{s.desc}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default Reminders;
