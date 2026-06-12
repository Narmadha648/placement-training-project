import { motion } from 'framer-motion';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import GlassCard from '../../components/shared/GlassCard';
import { useApp } from '../../context/AppContext';
import { mockAdminStats } from '../../data/mockData';
import { Users, Shield, Brain, Activity, AlertTriangle, Settings, CheckCircle, TrendingUp } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

const AdminPanel = () => {
  const { darkMode } = useApp();
  const text = darkMode ? 'text-white' : 'text-gray-900';
  const sub = darkMode ? 'text-gray-400' : 'text-gray-500';
  const gridColor = darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  const tickColor = darkMode ? '#9ca3af' : '#6b7280';

  const userGrowthData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [{
      label: 'Users',
      data: [800, 920, 1050, 1080, 1150, 1200, 1248],
      borderColor: '#2563EB',
      backgroundColor: 'rgba(37,99,235,0.1)',
      fill: true, tension: 0.4, pointRadius: 3,
    }],
  };

  const mlAccuracyData = {
    labels: ['Routine', 'Medicine', 'Anomaly', 'Mood', 'Health Risk', 'Sleep'],
    datasets: [{
      label: 'Accuracy %',
      data: [94.2, 91.8, 88.5, 85.3, 92.1, 87.9],
      backgroundColor: ['#2563EB', '#10B981', '#6366F1', '#F59E0B', '#EF4444', '#8B5CF6'],
      borderRadius: 8,
    }],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: gridColor }, ticks: { color: tickColor } },
      y: { grid: { color: gridColor }, ticks: { color: tickColor } },
    },
  };

  const stats = [
    { label: 'Total Users', value: mockAdminStats.totalUsers.toLocaleString(), icon: Users, color: 'text-blue-500', bg: 'bg-blue-50', change: '+8.2%' },
    { label: 'Active Users', value: mockAdminStats.activeUsers.toLocaleString(), icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50', change: '+5.1%' },
    { label: 'Caregivers', value: mockAdminStats.caregivers, icon: Shield, color: 'text-purple-500', bg: 'bg-purple-50', change: '+12%' },
    { label: 'Alerts Today', value: mockAdminStats.alertsToday, icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50', change: '-3' },
    { label: 'ML Accuracy', value: `${mockAdminStats.mlAccuracy}%`, icon: Brain, color: 'text-indigo-500', bg: 'bg-indigo-50', change: '+0.8%' },
    { label: 'Families', value: mockAdminStats.families, icon: Activity, color: 'text-yellow-500', bg: 'bg-yellow-50', change: '+15%' },
  ];

  const mlModels = [
    { name: 'Routine LSTM', accuracy: 94.2, status: 'running', last: '2 hrs ago' },
    { name: 'Anomaly Isolation Forest', accuracy: 88.5, status: 'running', last: '5 min ago' },
    { name: 'Medicine XGBoost', accuracy: 91.8, status: 'running', last: '1 hr ago' },
    { name: 'Sentiment NLP', accuracy: 85.3, status: 'training', last: '30 min ago' },
    { name: 'Health Risk Random Forest', accuracy: 92.1, status: 'running', last: '10 min ago' },
    { name: 'Sleep Pattern GRU', accuracy: 87.9, status: 'idle', last: '6 hrs ago' },
  ];

  const recentLogs = [
    { msg: 'User registered: elderly@newuser.com', time: '2 min ago', type: 'info' },
    { msg: 'ML Model retrained: Routine LSTM', time: '2 hrs ago', type: 'success' },
    { msg: 'Critical alert escalated for patient #247', time: '3 hrs ago', type: 'warning' },
    { msg: 'Backup completed successfully', time: '6 hrs ago', type: 'success' },
    { msg: 'New caregiver approved: Dr. Chen', time: '1 day ago', type: 'info' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${text}`}>Admin Panel</h1>
          <p className={`text-sm mt-1 ${sub}`}>Platform management & system health</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-primary text-white text-sm font-semibold hover:opacity-90">
          <Settings className="w-4 h-4" /> System Settings
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.06}>
            <div className={`w-9 h-9 ${s.bg} rounded-xl flex items-center justify-center mb-2`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            <p className={`text-xs ${sub} mt-0.5`}>{s.label}</p>
            <p className="text-xs text-emerald-500 mt-0.5 font-medium">{s.change}</p>
          </GlassCard>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard hover={false}>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-blue-500" />
            <h3 className={`font-bold ${text}`}>User Growth</h3>
          </div>
          <Line data={userGrowthData} options={chartOptions} />
        </GlassCard>

        <GlassCard hover={false}>
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-4 h-4 text-indigo-500" />
            <h3 className={`font-bold ${text}`}>ML Model Accuracy</h3>
          </div>
          <Bar data={mlAccuracyData} options={{ ...chartOptions, scales: { ...chartOptions.scales, y: { ...chartOptions.scales.y, min: 80, max: 100 } } }} />
        </GlassCard>
      </div>

      {/* ML Models status */}
      <GlassCard hover={false}>
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-indigo-500" />
          <h3 className={`font-bold ${text}`}>ML Model Status</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {mlModels.map((model, i) => (
            <motion.div key={model.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.08 }}
              className={`p-4 rounded-xl ${darkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
              <div className="flex items-center justify-between mb-2">
                <p className={`text-sm font-semibold ${text}`}>{model.name}</p>
                <span className={`w-2 h-2 rounded-full ${
                  model.status === 'running' ? 'bg-emerald-400' :
                  model.status === 'training' ? 'bg-yellow-400 animate-pulse' :
                  'bg-gray-300'
                }`} />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className={sub}>Accuracy: <span className="font-bold text-blue-500">{model.accuracy}%</span></span>
                <span className={`capitalize px-2 py-0.5 rounded-full ${
                  model.status === 'running' ? 'bg-emerald-100 text-emerald-700' :
                  model.status === 'training' ? 'bg-yellow-100 text-yellow-700' :
                  darkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-200 text-gray-500'
                }`}>{model.status}</span>
              </div>
              <p className={`text-xs mt-1 ${sub}`}>Last run: {model.last}</p>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      {/* System logs */}
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard hover={false}>
          <h3 className={`font-bold ${text} mb-4`}>Recent System Logs</h3>
          <div className="space-y-2">
            {recentLogs.map((log, i) => (
              <div key={i} className={`flex items-start gap-3 p-2.5 rounded-xl ${darkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                  log.type === 'success' ? 'bg-emerald-400' : log.type === 'warning' ? 'bg-yellow-400' : 'bg-blue-400'
                }`} />
                <p className={`text-sm flex-1 ${text}`}>{log.msg}</p>
                <span className={`text-xs ${sub} whitespace-nowrap`}>{log.time}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <h3 className={`font-bold ${text} mb-4`}>Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Manage Users', icon: '👥', color: 'bg-blue-50 text-blue-700' },
              { label: 'View Reports', icon: '📊', color: 'bg-emerald-50 text-emerald-700' },
              { label: 'ML Settings', icon: '🧠', color: 'bg-indigo-50 text-indigo-700' },
              { label: 'Security Logs', icon: '🔐', color: 'bg-red-50 text-red-700' },
              { label: 'Notifications', icon: '🔔', color: 'bg-yellow-50 text-yellow-700' },
              { label: 'System Health', icon: '⚙️', color: 'bg-purple-50 text-purple-700' },
            ].map(a => (
              <button key={a.label} className={`flex items-center gap-3 p-3 rounded-xl ${a.color} hover:opacity-80 transition-opacity text-left`}>
                <span className="text-2xl">{a.icon}</span>
                <span className="text-sm font-medium">{a.label}</span>
              </button>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default AdminPanel;
