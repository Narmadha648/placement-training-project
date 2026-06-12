import { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../../components/shared/GlassCard';
import HealthScoreRing from '../../components/shared/HealthScoreRing';
import { useApp } from '../../context/AppContext';
import { mockElderlyUsers, mockAppointments } from '../../data/mockData';
import { AlertTriangle, Bell, Users, Calendar, Activity, CheckCircle } from 'lucide-react';

const CaregiverDashboard = () => {
  const { darkMode } = useApp();
  const [filter, setFilter] = useState('all');
  const text = darkMode ? 'text-white' : 'text-gray-900';
  const sub = darkMode ? 'text-gray-400' : 'text-gray-500';

  const filtered = filter === 'all'
    ? mockElderlyUsers
    : mockElderlyUsers.filter(u => u.riskLevel === filter);

  const criticalAlerts = [
    { id: 1, user: 'Dorothy Wilson', type: 'medicine', msg: 'Missed 3 doses in a row', time: '2 hrs ago', severity: 'critical' },
    { id: 2, user: 'Robert Davis', type: 'routine', msg: 'No activity detected for 6 hours', time: '4 hrs ago', severity: 'high' },
    { id: 3, user: 'Margaret Johnson', type: 'mood', msg: 'Mood reported as "Sad" for 3 days', time: '1 day ago', severity: 'medium' },
  ];

  const riskColors = { low: '#10B981', medium: '#F59E0B', high: '#EF4444' };
  const severityStyle = {
    critical: 'border-red-400 bg-red-50',
    high: 'border-orange-400 bg-orange-50',
    medium: 'border-yellow-400 bg-yellow-50',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>Caregiver Dashboard</h1>
        <p className={`text-sm mt-1 ${sub}`}>Manage and monitor all patients in real-time</p>
      </div>

      {/* Overview stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Patients', value: mockElderlyUsers.length, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Active Now', value: mockElderlyUsers.filter(u => u.status === 'active').length, icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'High Risk', value: mockElderlyUsers.filter(u => u.riskLevel === 'high').length, icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50' },
          { label: 'Critical Alerts', value: criticalAlerts.length, icon: Bell, color: 'text-yellow-500', bg: 'bg-yellow-50' },
        ].map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.1}>
            <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-2`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className={`text-xs ${sub}`}>{s.label}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Patient list */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className={`font-bold ${text}`}>All Patients</h2>
            <div className="flex gap-1">
              {['all', 'low', 'medium', 'high'].map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium capitalize transition-colors ${
                    filter === f ? 'gradient-primary text-white' : darkMode ? 'text-gray-400 hover:bg-white/5' : 'text-gray-500 hover:bg-gray-100'
                  }`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((u, i) => (
              <motion.div key={u.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <GlassCard hover className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                      style={{ backgroundColor: riskColors[u.riskLevel] }}>
                      {u.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className={`font-semibold ${text}`}>{u.name}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${
                          u.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                          u.status === 'idle' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>{u.status}</span>
                      </div>
                      <p className={`text-xs ${sub}`}>Age {u.age} · Last seen {u.lastSeen}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="h-1.5 flex-1 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full transition-all" style={{
                            width: `${u.healthScore}%`,
                            backgroundColor: riskColors[u.riskLevel]
                          }} />
                        </div>
                        <span className={`text-xs font-bold`} style={{ color: riskColors[u.riskLevel] }}>{u.healthScore}</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <button className="px-3 py-1.5 gradient-primary text-white text-xs rounded-xl font-medium hover:opacity-90">
                        View
                      </button>
                      <button className={`px-3 py-1.5 text-xs rounded-xl font-medium ${darkMode ? 'bg-white/10 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                        Message
                      </button>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Critical alerts */}
          <GlassCard hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              <h3 className={`font-bold ${text}`}>Critical Alerts</h3>
            </div>
            <div className="space-y-3">
              {criticalAlerts.map(a => (
                <div key={a.id} className={`p-3 rounded-xl border-l-4 ${severityStyle[a.severity]}`}>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-bold text-gray-800">{a.user}</p>
                    <span className="text-xs text-gray-400">{a.time}</span>
                  </div>
                  <p className="text-xs text-gray-600">{a.msg}</p>
                  <button className="mt-2 text-xs text-blue-600 font-medium hover:text-blue-700">
                    Respond →
                  </button>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Appointments */}
          <GlassCard hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-4 h-4 text-blue-500" />
              <h3 className={`font-bold ${text}`}>Today's Appointments</h3>
            </div>
            <div className="space-y-2">
              {mockAppointments.slice(0, 2).map(apt => (
                <div key={apt.id} className={`p-3 rounded-xl ${darkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between">
                    <p className={`text-sm font-medium ${text}`}>{apt.doctor}</p>
                    <span className={`text-xs ${apt.date === 'Today' ? 'text-red-500' : 'text-blue-500'} font-medium`}>{apt.date}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">⏰ {apt.time} · Margaret J.</p>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Risk overview */}
          <GlassCard hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-4 h-4 text-purple-500" />
              <h3 className={`font-bold ${text}`}>Risk Overview</h3>
            </div>
            <div className="space-y-3">
              {['low', 'medium', 'high'].map(level => {
                const count = mockElderlyUsers.filter(u => u.riskLevel === level).length;
                const pct = (count / mockElderlyUsers.length) * 100;
                return (
                  <div key={level}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="capitalize font-medium" style={{ color: riskColors[level] }}>{level} Risk</span>
                      <span className={sub}>{count} patients</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1 }}
                        className="h-full rounded-full" style={{ backgroundColor: riskColors[level] }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default CaregiverDashboard;
