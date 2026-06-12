import { useState } from 'react';
import { motion } from 'framer-motion';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import GlassCard from '../../components/shared/GlassCard';
import { useApp } from '../../context/AppContext';
import { mockHealthScoreHistory, mockMoodHistory } from '../../data/mockData';
import { Download, FileText, TrendingUp, Activity } from 'lucide-react';
import toast from 'react-hot-toast';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

const Reports = () => {
  const { darkMode } = useApp();
  const [period, setPeriod] = useState('weekly');
  const text = darkMode ? 'text-white' : 'text-gray-900';
  const sub = darkMode ? 'text-gray-400' : 'text-gray-500';
  const gridColor = darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  const tickColor = darkMode ? '#9ca3af' : '#6b7280';

  const multilineData = {
    labels: mockHealthScoreHistory.labels[period],
    datasets: [
      {
        label: 'Health Score',
        data: mockHealthScoreHistory[period],
        borderColor: '#2563EB',
        backgroundColor: 'rgba(37,99,235,0.05)',
        fill: true, tension: 0.4, pointRadius: 3,
      },
      {
        label: 'Medicine',
        data: mockHealthScoreHistory[period].map(v => v * 0.95 + Math.random() * 5),
        borderColor: '#10B981',
        backgroundColor: 'transparent',
        tension: 0.4, pointRadius: 3,
      },
      {
        label: 'Exercise',
        data: mockHealthScoreHistory[period].map(v => v * 0.8 + Math.random() * 8),
        borderColor: '#6366F1',
        backgroundColor: 'transparent',
        tension: 0.4, pointRadius: 3,
      },
    ],
  };

  const moodData = {
    labels: mockMoodHistory.map(m => m.date),
    datasets: [{
      label: 'Mood Score',
      data: mockMoodHistory.map(m => m.score),
      backgroundColor: mockMoodHistory.map(m =>
        m.mood === 'happy' ? '#10B981' :
        m.mood === 'normal' ? '#6366F1' :
        m.mood === 'sad' ? '#F59E0B' : '#EF4444'
      ),
      borderRadius: 8,
    }],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { labels: { color: tickColor, boxWidth: 12, padding: 16 } }, tooltip: { enabled: true } },
    scales: {
      x: { grid: { color: gridColor }, ticks: { color: tickColor } },
      y: { grid: { color: gridColor }, ticks: { color: tickColor } },
    },
  };

  const handleDownload = (type) => {
    toast.success(`${type} report download started! 📄`);
  };

  const reportCards = [
    { title: 'Daily Report', desc: "Today's complete health summary", icon: '📅', type: 'Daily' },
    { title: 'Weekly Report', desc: 'Last 7 days analysis', icon: '📊', type: 'Weekly' },
    { title: 'Monthly Report', desc: '30-day comprehensive review', icon: '📈', type: 'Monthly' },
    { title: 'Medicine Report', desc: 'Full adherence history', icon: '💊', type: 'Medicine' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${text}`}>Health Reports</h1>
          <p className={`text-sm mt-1 ${sub}`}>AI-generated insights and downloadable reports</p>
        </div>
        <div className="flex gap-1">
          {['weekly', 'monthly'].map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                period === p ? 'gradient-primary text-white' : darkMode ? 'text-gray-400 hover:bg-white/10' : 'text-gray-500 hover:bg-gray-100'
              }`}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Avg Health Score', value: '80', unit: '/100', change: '+4%', positive: true, icon: '❤️' },
          { label: 'Medicine Adherence', value: '92', unit: '%', change: '+2%', positive: true, icon: '💊' },
          { label: 'Exercise Days', value: '5', unit: '/7', change: '-1', positive: false, icon: '🏃' },
          { label: 'Sleep Quality', value: '78', unit: '%', change: '+3%', positive: true, icon: '😴' },
        ].map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.1}>
            <div className="text-2xl mb-2">{s.icon}</div>
            <p className={`text-2xl font-bold ${text}`}>{s.value}<span className={`text-sm ${sub}`}>{s.unit}</span></p>
            <p className={`text-xs ${sub} mt-0.5`}>{s.label}</p>
            <p className={`text-xs font-medium mt-1 ${s.positive ? 'text-emerald-500' : 'text-red-400'}`}>
              {s.positive ? '↑' : '↓'} {s.change} this week
            </p>
          </GlassCard>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard hover={false}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              <h3 className={`font-bold ${text}`}>Health Trends</h3>
            </div>
          </div>
          <Line data={multilineData} options={chartOptions} />
        </GlassCard>

        <GlassCard hover={false}>
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-4 h-4 text-purple-500" />
            <h3 className={`font-bold ${text}`}>Mood History</h3>
          </div>
          <Bar data={moodData} options={{ ...chartOptions, plugins: { legend: { display: false } } }} />
          <div className="flex gap-4 mt-3 justify-center">
            {[{ color: '#10B981', label: 'Happy' }, { color: '#6366F1', label: 'Normal' }, { color: '#F59E0B', label: 'Sad' }, { color: '#EF4444', label: 'Angry' }].map(m => (
              <div key={m.label} className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: m.color }} />
                <span className={`text-xs ${sub}`}>{m.label}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Routine consistency */}
      <GlassCard hover={false}>
        <h3 className={`font-bold ${text} mb-4`}>Routine Consistency Heatmap</h3>
        <div className="grid grid-cols-7 gap-1">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
            <div key={d} className={`text-center text-xs ${sub} mb-2`}>{d}</div>
          ))}
          {[...Array(28)].map((_, i) => {
            const score = 30 + Math.random() * 70;
            return (
              <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.02 }}
                className="aspect-square rounded-md cursor-pointer hover:scale-110 transition-transform"
                title={`Score: ${Math.round(score)}%`}
                style={{ backgroundColor: score > 70 ? '#10B981' : score > 50 ? '#F59E0B' : '#EF4444', opacity: 0.3 + score / 150 }}
              />
            );
          })}
        </div>
        <div className="flex items-center gap-4 mt-3">
          <span className={`text-xs ${sub}`}>Less Active</span>
          <div className="flex gap-1">
            {['#EF4444', '#F59E0B', '#10B981'].map(c => (
              <div key={c} className="w-4 h-4 rounded" style={{ backgroundColor: c }} />
            ))}
          </div>
          <span className={`text-xs ${sub}`}>More Active</span>
        </div>
      </GlassCard>

      {/* Downloadable reports */}
      <GlassCard hover={false}>
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-blue-500" />
          <h3 className={`font-bold ${text}`}>Download Reports</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reportCards.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className={`p-4 rounded-2xl border ${darkMode ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-100'}`}>
              <div className="text-3xl mb-3">{r.icon}</div>
              <h4 className={`font-bold ${text} mb-1`}>{r.title}</h4>
              <p className={`text-xs ${sub} mb-4`}>{r.desc}</p>
              <button
                onClick={() => handleDownload(r.type)}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl gradient-primary text-white text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <Download className="w-3.5 h-3.5" /> Download PDF
              </button>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default Reports;
