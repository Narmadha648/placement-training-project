import { useState } from 'react';
import { motion } from 'framer-motion';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import GlassCard from '../../components/shared/GlassCard';
import HealthScoreRing from '../../components/shared/HealthScoreRing';
import { useApp } from '../../context/AppContext';
import { mockHealthScoreHistory } from '../../data/mockData';
import { TrendingUp, TrendingDown } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

const HealthScore = () => {
  const { darkMode } = useApp();
  const [period, setPeriod] = useState('weekly');
  const text = darkMode ? 'text-white' : 'text-gray-900';
  const sub = darkMode ? 'text-gray-400' : 'text-gray-500';
  const gridColor = darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  const tickColor = darkMode ? '#9ca3af' : '#6b7280';

  const lineData = {
    labels: mockHealthScoreHistory.labels[period],
    datasets: [{
      label: 'Health Score',
      data: mockHealthScoreHistory[period],
      borderColor: '#2563EB',
      backgroundColor: 'rgba(37,99,235,0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#2563EB',
      pointRadius: 4,
    }],
  };

  const barData = {
    labels: ['Medicine', 'Meals', 'Exercise', 'Sleep', 'Appointments', 'Mood'],
    datasets: [{
      label: 'Score (%)',
      data: Object.values(mockHealthScoreHistory.components),
      backgroundColor: ['#2563EB', '#10B981', '#6366F1', '#F59E0B', '#EF4444', '#8B5CF6'],
      borderRadius: 8,
    }],
  };

  const doughnutData = {
    labels: ['Medicine', 'Meals', 'Exercise', 'Sleep', 'Appointments', 'Mood'],
    datasets: [{
      data: Object.values(mockHealthScoreHistory.components),
      backgroundColor: ['#2563EB', '#10B981', '#6366F1', '#F59E0B', '#EF4444', '#8B5CF6'],
      borderWidth: 0,
    }],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false }, tooltip: { enabled: true } },
    scales: {
      x: { grid: { color: gridColor }, ticks: { color: tickColor } },
      y: { grid: { color: gridColor }, ticks: { color: tickColor }, min: 0, max: 100 },
    },
  };

  const components = [
    { key: 'medicine', label: 'Medicine', icon: '💊', score: 90, trend: +5 },
    { key: 'meals', label: 'Meals', icon: '🍽️', score: 85, trend: +2 },
    { key: 'exercise', label: 'Exercise', icon: '🏃', score: 70, trend: -3 },
    { key: 'sleep', label: 'Sleep', icon: '😴', score: 80, trend: +1 },
    { key: 'appointments', label: 'Appointments', icon: '🏥', score: 95, trend: 0 },
    { key: 'mood', label: 'Mood', icon: '😊', score: 75, trend: +4 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>Health Score Dashboard</h1>
        <p className={`text-sm mt-1 ${sub}`}>Track your wellness across all dimensions</p>
      </div>

      {/* Overall score + components */}
      <div className="grid md:grid-cols-3 gap-6">
        <GlassCard className="flex flex-col items-center justify-center py-6">
          <HealthScoreRing score={82} size={140} strokeWidth={12} />
          <p className={`text-sm font-medium mt-4 ${sub}`}>Overall Health Score</p>
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-emerald-500 font-semibold">+3 from last week</span>
          </div>
        </GlassCard>

        <div className="md:col-span-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {components.map((c, i) => (
              <GlassCard key={c.key} delay={i * 0.08} hover className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{c.icon}</span>
                  <div className={`flex items-center gap-1 text-xs font-medium ${c.trend > 0 ? 'text-emerald-500' : c.trend < 0 ? 'text-red-500' : 'text-gray-400'}`}>
                    {c.trend > 0 ? <TrendingUp className="w-3 h-3" /> : c.trend < 0 ? <TrendingDown className="w-3 h-3" /> : null}
                    {c.trend > 0 ? `+${c.trend}` : c.trend === 0 ? '—' : c.trend}
                  </div>
                </div>
                <p className={`text-xl font-bold ${c.score >= 80 ? 'text-emerald-500' : c.score >= 60 ? 'text-yellow-500' : 'text-red-500'}`}>
                  {c.score}%
                </p>
                <p className={`text-xs ${sub} mt-0.5`}>{c.label}</p>
                <div className="h-1 bg-gray-100 rounded-full mt-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${c.score}%` }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                    className={`h-full rounded-full ${c.score >= 80 ? 'bg-emerald-400' : c.score >= 60 ? 'bg-yellow-400' : 'bg-red-400'}`}
                  />
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard hover={false}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`font-bold ${text}`}>Score Trend</h3>
            <div className="flex gap-1">
              {['weekly', 'monthly'].map(p => (
                <button key={p} onClick={() => setPeriod(p)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    period === p ? 'gradient-primary text-white' : darkMode ? 'text-gray-400 hover:bg-white/5' : 'text-gray-500 hover:bg-gray-100'
                  }`}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <Line data={lineData} options={chartOptions} />
        </GlassCard>

        <GlassCard hover={false}>
          <h3 className={`font-bold ${text} mb-4`}>Component Breakdown</h3>
          <Bar data={barData} options={{ ...chartOptions, plugins: { legend: { display: false } } }} />
        </GlassCard>
      </div>

      {/* Doughnut + tips */}
      <div className="grid lg:grid-cols-3 gap-6">
        <GlassCard hover={false} className="flex flex-col items-center">
          <h3 className={`font-bold ${text} mb-4 self-start`}>Score Distribution</h3>
          <div className="w-48">
            <Doughnut data={doughnutData} options={{ plugins: { legend: { display: false } }, cutout: '60%' }} />
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4 w-full">
            {doughnutData.labels.map((label, i) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: doughnutData.datasets[0].backgroundColor[i] }} />
                <span className={`text-xs ${sub}`}>{label}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="lg:col-span-2">
          <GlassCard hover={false}>
            <h3 className={`font-bold ${text} mb-4`}>AI Recommendations</h3>
            <div className="space-y-3">
              {[
                { icon: '🏃', title: 'Increase Exercise', desc: 'Your exercise score is below average. Aim for 30 min daily walks.', color: 'bg-purple-50 border-purple-100', textColor: 'text-purple-700' },
                { icon: '😊', title: 'Mood Improvement', desc: 'Consider social activities. Your mood trend shows a slight decline mid-week.', color: 'bg-yellow-50 border-yellow-100', textColor: 'text-yellow-700' },
                { icon: '💊', title: 'Maintain Medicine Streak', desc: 'Your medicine compliance is excellent at 90%! Keep it up this week.', color: 'bg-emerald-50 border-emerald-100', textColor: 'text-emerald-700' },
                { icon: '😴', title: 'Sleep Consistency', desc: 'Try to sleep and wake at consistent times to improve your sleep score.', color: 'bg-blue-50 border-blue-100', textColor: 'text-blue-700' },
              ].map((rec, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  className={`flex items-start gap-3 p-3 rounded-xl border ${rec.color}`}>
                  <span className="text-2xl">{rec.icon}</span>
                  <div>
                    <p className={`text-sm font-semibold ${rec.textColor}`}>{rec.title}</p>
                    <p className={`text-xs ${sub} mt-0.5`}>{rec.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default HealthScore;
