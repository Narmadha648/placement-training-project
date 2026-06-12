import { useState } from 'react';
import { motion } from 'framer-motion';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import GlassCard from '../../components/shared/GlassCard';
import HealthScoreRing from '../../components/shared/HealthScoreRing';
import { useApp } from '../../context/AppContext';
import { mockElderlyUsers, mockHealthScoreHistory } from '../../data/mockData';
import { AlertTriangle, Check, Activity, MapPin, Phone } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const statusColors = {
  active: 'bg-emerald-100 text-emerald-700',
  idle: 'bg-yellow-100 text-yellow-700',
  alert: 'bg-red-100 text-red-700',
};

const riskColors = {
  low: 'text-emerald-500',
  medium: 'text-yellow-500',
  high: 'text-red-500',
};

const FamilyDashboard = () => {
  const { darkMode } = useApp();
  const [selected, setSelected] = useState(mockElderlyUsers[0]);
  const text = darkMode ? 'text-white' : 'text-gray-900';
  const sub = darkMode ? 'text-gray-400' : 'text-gray-500';

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { color: '#9ca3af', font: { size: 10 } } },
      y: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { color: '#9ca3af', font: { size: 10 } }, min: 0, max: 100 },
    },
  };

  const trendData = {
    labels: mockHealthScoreHistory.labels.weekly,
    datasets: [{
      data: mockHealthScoreHistory.weekly,
      borderColor: selected.riskLevel === 'high' ? '#EF4444' : selected.riskLevel === 'medium' ? '#F59E0B' : '#10B981',
      backgroundColor: 'rgba(37,99,235,0.05)',
      fill: true, tension: 0.4, pointRadius: 3,
    }],
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>Family Dashboard</h1>
        <p className={`text-sm mt-1 ${sub}`}>Real-time monitoring of your loved ones</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Elderly users list */}
        <div>
          <h2 className={`font-bold ${text} mb-3`}>Your Elderly</h2>
          <div className="space-y-3">
            {mockElderlyUsers.map(u => (
              <motion.div key={u.id} whileHover={{ scale: 1.01 }} onClick={() => setSelected(u)}
                className={`cursor-pointer p-4 rounded-2xl border-2 transition-all ${
                  selected.id === u.id
                    ? 'border-blue-400 bg-blue-50'
                    : darkMode ? 'border-white/10 bg-white/5 hover:bg-white/10' : 'border-gray-100 bg-white hover:border-gray-200 shadow-sm'
                }`}>
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0 ${
                    u.riskLevel === 'high' ? 'bg-red-400' : u.riskLevel === 'medium' ? 'bg-yellow-400' : 'bg-emerald-400'
                  }`}>
                    {u.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold ${selected.id === u.id ? 'text-blue-700' : text} truncate`}>{u.name}</p>
                    <p className={`text-xs ${sub}`}>Age {u.age} · Last seen {u.lastSeen}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${riskColors[u.riskLevel]}`}>{u.healthScore}</p>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${statusColors[u.status]}`}>
                      {u.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick actions */}
          <div className="mt-4 space-y-2">
            <button className="w-full flex items-center gap-2 p-3 bg-blue-50 text-blue-700 rounded-xl text-sm font-medium hover:bg-blue-100 transition-colors">
              <Phone className="w-4 h-4" /> Call {selected.name.split(' ')[0]}
            </button>
            <button className="w-full flex items-center gap-2 p-3 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-medium hover:bg-emerald-100 transition-colors">
              <MapPin className="w-4 h-4" /> Check Location
            </button>
          </div>
        </div>

        {/* Detail panel */}
        <div className="lg:col-span-2 space-y-4">
          {/* Header */}
          <GlassCard hover={false}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold ${
                  selected.riskLevel === 'high' ? 'bg-red-400' : selected.riskLevel === 'medium' ? 'bg-yellow-400' : 'bg-emerald-400'
                }`}>
                  {selected.name[0]}
                </div>
                <div>
                  <h3 className={`text-xl font-bold ${text}`}>{selected.name}</h3>
                  <p className={`text-sm ${sub}`}>Age {selected.age} · Last active {selected.lastSeen}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[selected.status]}`}>{selected.status}</span>
                    <span className={`text-xs font-semibold ${riskColors[selected.riskLevel]}`}>
                      {selected.riskLevel === 'high' ? '⚠️' : selected.riskLevel === 'medium' ? '⚡' : '✅'} {selected.riskLevel} risk
                    </span>
                  </div>
                </div>
              </div>
              <HealthScoreRing score={selected.healthScore} size={90} strokeWidth={7} />
            </div>
          </GlassCard>

          {/* Metrics grid */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Medicine', value: '90%', icon: '💊', ok: true },
              { label: 'Meals Today', value: '2/3', icon: '🍽️', ok: true },
              { label: 'Exercise', value: 'Skipped', icon: '🚶', ok: false },
              { label: 'Sleep', value: '7.5h', icon: '😴', ok: true },
              { label: 'Mood', value: 'Happy 😊', icon: '❤️', ok: true },
              { label: 'Appointments', value: '1 today', icon: '🏥', ok: true },
            ].map((m, i) => (
              <GlassCard key={m.label} delay={i * 0.05}>
                <div className="text-2xl mb-1">{m.icon}</div>
                <p className={`font-bold ${m.ok ? 'text-emerald-500' : 'text-red-400'}`}>{m.value}</p>
                <p className={`text-xs ${sub}`}>{m.label}</p>
              </GlassCard>
            ))}
          </div>

          {/* Trend chart */}
          <GlassCard hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-4 h-4 text-blue-500" />
              <h3 className={`font-bold ${text}`}>Weekly Health Trend</h3>
            </div>
            <Line data={trendData} options={chartOptions} />
          </GlassCard>

          {/* Recent alerts */}
          <GlassCard hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-yellow-500" />
              <h3 className={`font-bold ${text}`}>Recent Alerts</h3>
            </div>
            <div className="space-y-2">
              {[
                { msg: 'Skipped morning walk', time: '9:30 AM', type: 'warning' },
                { msg: 'Medicine taken on time', time: '8:02 AM', type: 'success' },
                { msg: 'Doctor appointment today 3 PM', time: '8:00 AM', type: 'info' },
              ].map((a, i) => (
                <div key={i} className={`flex items-center gap-3 p-2.5 rounded-xl ${darkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    a.type === 'success' ? 'bg-emerald-100' : a.type === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'
                  }`}>
                    {a.type === 'success' ? <Check className="w-3 h-3 text-emerald-600" /> : <AlertTriangle className="w-3 h-3 text-yellow-600" />}
                  </div>
                  <p className={`text-sm flex-1 ${text}`}>{a.msg}</p>
                  <span className={`text-xs ${sub}`}>{a.time}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default FamilyDashboard;
