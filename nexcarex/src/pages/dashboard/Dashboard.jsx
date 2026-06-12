import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import GlassCard from '../../components/shared/GlassCard';
import HealthScoreRing from '../../components/shared/HealthScoreRing';
import {
  mockTasks, mockMedicines, mockAppointments,
  mockAIPredictions, mockRecentActivity, mockHealthScoreHistory
} from '../../data/mockData';
import { AlertTriangle, Check, Clock, ChevronRight, Zap, Activity } from 'lucide-react';

const moods = [
  { emoji: '😊', label: 'Happy', value: 'happy' },
  { emoji: '🙂', label: 'Normal', value: 'normal' },
  { emoji: '😔', label: 'Sad', value: 'sad' },
  { emoji: '😡', label: 'Angry', value: 'angry' },
];

const getHour = () => new Date().getHours();
const getGreeting = () => {
  const h = getHour();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  return 'Good Evening';
};

const priorityColor = { high: 'text-red-500 bg-red-50', medium: 'text-yellow-500 bg-yellow-50', low: 'text-green-500 bg-green-50' };

const Dashboard = () => {
  const { user } = useAuth();
  const { darkMode } = useApp();
  const [selectedMood, setSelectedMood] = useState(null);
  const [tasks, setTasks] = useState(mockTasks);
  const [emergency, setEmergency] = useState(false);

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const completedTasks = tasks.filter(t => t.done).length;
  const score = mockHealthScoreHistory.components;

  const textPrimary = darkMode ? 'text-white' : 'text-gray-900';
  const textSub = darkMode ? 'text-gray-400' : 'text-gray-500';

  return (
    <div className="space-y-6">
      {/* Greeting + emergency */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className={`text-3xl font-bold ${textPrimary}`}>
            {getGreeting()}, <span className="text-gradient">{user?.name?.split(' ')[0] || 'Friend'}</span> 👋
          </h1>
          <p className={`text-sm mt-1 ${textSub}`}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </motion.div>

        {/* Emergency button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setEmergency(true)}
          className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-2xl font-bold shadow-lg transition-colors"
        >
          <AlertTriangle className="w-5 h-5" />
          🆘 EMERGENCY
        </motion.button>
      </div>

      {emergency && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-500 text-white rounded-2xl p-5 flex items-center justify-between"
        >
          <div>
            <p className="font-bold text-lg">🚨 Emergency Alert Sent!</p>
            <p className="text-sm text-red-100">Caregiver and family have been notified. Help is on the way.</p>
          </div>
          <button onClick={() => setEmergency(false)} className="text-red-200 hover:text-white text-2xl font-bold">✕</button>
        </motion.div>
      )}

      {/* Top stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Health Score', value: '82/100', change: '+3 this week', color: 'text-emerald-500', bg: 'bg-emerald-50', icon: '❤️' },
          { label: 'Tasks Done', value: `${completedTasks}/${tasks.length}`, change: `${Math.round(completedTasks/tasks.length*100)}% complete`, color: 'text-blue-500', bg: 'bg-blue-50', icon: '✅' },
          { label: 'Medicines Left', value: '2/4', change: 'Next at 12:00 PM', color: 'text-purple-500', bg: 'bg-purple-50', icon: '💊' },
          { label: 'AI Risk Level', value: 'Low', change: 'All systems normal', color: 'text-green-500', bg: 'bg-green-50', icon: '🛡️' },
        ].map((stat, i) => (
          <GlassCard key={stat.label} delay={i * 0.1}>
            <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center text-xl mb-3`}>
              {stat.icon}
            </div>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className={`text-sm font-medium ${textPrimary} mt-0.5`}>{stat.label}</p>
            <p className={`text-xs ${textSub} mt-0.5`}>{stat.change}</p>
          </GlassCard>
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Health + Tasks */}
        <div className="lg:col-span-2 space-y-6">
          {/* Health Score + Mood */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Health Score */}
            <GlassCard>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-bold ${textPrimary}`}>Today's Health Score</h3>
                <span className="text-xs text-blue-500 font-medium">↗ Trending up</span>
              </div>
              <div className="flex items-center gap-6">
                <HealthScoreRing score={82} size={100} strokeWidth={8} />
                <div className="space-y-2 flex-1">
                  {Object.entries(score).map(([key, val]) => (
                    <div key={key}>
                      <div className="flex justify-between text-xs mb-0.5">
                        <span className={`capitalize ${textSub}`}>{key}</span>
                        <span className={`font-medium ${textPrimary}`}>{val}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${val}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className={`h-full rounded-full ${val >= 80 ? 'bg-emerald-400' : val >= 60 ? 'bg-yellow-400' : 'bg-red-400'}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>

            {/* Mood Tracker */}
            <GlassCard>
              <h3 className={`font-bold ${textPrimary} mb-4`}>How Are You Feeling?</h3>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {moods.map(mood => (
                  <button
                    key={mood.value}
                    onClick={() => setSelectedMood(mood.value)}
                    className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1 transition-all duration-200 ${
                      selectedMood === mood.value
                        ? 'border-blue-400 bg-blue-50 scale-105'
                        : darkMode ? 'border-white/10 hover:border-white/20' : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <span className="text-3xl">{mood.emoji}</span>
                    <span className={`text-xs font-medium ${selectedMood === mood.value ? 'text-blue-600' : textSub}`}>{mood.label}</span>
                  </button>
                ))}
              </div>
              {selectedMood && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="bg-blue-50 rounded-xl p-3 text-sm text-blue-700 text-center">
                  ✨ Mood logged! AI will analyze your emotional trend.
                </motion.div>
              )}
            </GlassCard>
          </div>

          {/* Today's Tasks */}
          <GlassCard hover={false}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`font-bold ${textPrimary}`}>Today's Tasks</h3>
              <span className={`text-xs px-2 py-1 rounded-full ${darkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-50 text-blue-600'} font-medium`}>
                {completedTasks}/{tasks.length} Done
              </span>
            </div>
            <div className="space-y-2">
              {tasks.map((task, i) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => toggleTask(task.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                    task.done
                      ? darkMode ? 'bg-white/5 opacity-60' : 'bg-gray-50 opacity-60'
                      : darkMode ? 'bg-white/5 hover:bg-white/10' : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                    task.done ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300'
                  }`}>
                    {task.done && <Check className="w-4 h-4 text-white" />}
                  </div>
                  <span className="text-xl">{task.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${task.done ? 'line-through text-gray-400' : textPrimary}`}>{task.title}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-400">{task.time}</span>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColor[task.priority]}`}>
                    {task.priority}
                  </span>
                </motion.div>
              ))}
            </div>
          </GlassCard>

          {/* Recent Activity */}
          <GlassCard hover={false}>
            <h3 className={`font-bold ${textPrimary} mb-4`}>Recent Activity</h3>
            <div className="space-y-3">
              {mockRecentActivity.map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${
                    a.type === 'alert' ? 'bg-red-100' : 'bg-blue-50'
                  }`}>
                    {a.icon}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm ${textPrimary}`}>{a.action}</p>
                    <p className="text-xs text-gray-400">{a.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Medicines */}
          <GlassCard hover={false}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`font-bold ${textPrimary}`}>💊 Medicines</h3>
              <ChevronRight className={`w-4 h-4 ${textSub}`} />
            </div>
            <div className="space-y-3">
              {mockMedicines.map(med => (
                <div key={med.id} className={`flex items-center gap-3 p-2.5 rounded-xl ${
                  darkMode ? 'bg-white/5' : 'bg-gray-50'
                }`}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                    style={{ backgroundColor: `${med.color}20` }}>💊</div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${textPrimary} truncate`}>{med.name}</p>
                    <p className="text-xs text-gray-400">{med.dose} · {med.time}</p>
                  </div>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    med.taken ? 'bg-emerald-100' : 'bg-gray-100'
                  }`}>
                    {med.taken ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Clock className="w-3.5 h-3.5 text-gray-400" />}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Appointments */}
          <GlassCard hover={false}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`font-bold ${textPrimary}`}>🏥 Appointments</h3>
              <ChevronRight className={`w-4 h-4 ${textSub}`} />
            </div>
            <div className="space-y-3">
              {mockAppointments.map(apt => (
                <div key={apt.id} className={`p-3 rounded-xl ${darkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between mb-1">
                    <p className={`text-sm font-semibold ${textPrimary}`}>{apt.doctor}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      apt.date === 'Today' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                    }`}>{apt.date}</span>
                  </div>
                  <p className="text-xs text-blue-500">{apt.specialty}</p>
                  <p className="text-xs text-gray-400 mt-1">⏰ {apt.time} · 📍 {apt.location}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* AI Predictions */}
          <GlassCard hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-yellow-500" />
              <h3 className={`font-bold ${textPrimary}`}>AI Predictions</h3>
            </div>
            <div className="space-y-3">
              {mockAIPredictions.map(pred => (
                <div key={pred.id} className={`p-3 rounded-xl border ${darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-100'}`}>
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-xl">{pred.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-semibold ${textPrimary}`}>{pred.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{pred.description}</p>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className={textSub}>Probability</span>
                      <span className="font-bold" style={{ color: pred.color }}>{pred.probability}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pred.probability}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: pred.color }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
