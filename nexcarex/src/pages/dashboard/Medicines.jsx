import { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../../components/shared/GlassCard';
import { useApp } from '../../context/AppContext';
import { mockMedicines } from '../../data/mockData';
import { Check, Clock, Plus, AlertTriangle, Bell } from 'lucide-react';
import toast from 'react-hot-toast';

const Medicines = () => {
  const { darkMode } = useApp();
  const [medicines, setMedicines] = useState(mockMedicines);
  const text = darkMode ? 'text-white' : 'text-gray-900';
  const sub = darkMode ? 'text-gray-400' : 'text-gray-500';

  const takeMedicine = (id) => {
    setMedicines(prev => prev.map(m => m.id === id ? { ...m, taken: true } : m));
    toast.success('Medicine marked as taken! ✅');
  };

  const taken = medicines.filter(m => m.taken).length;
  const adherence = Math.round(taken / medicines.length * 100);

  const fullSchedule = [
    { time: '8:00 AM', meds: medicines.filter((_, i) => i < 2) },
    { time: '12:00 PM', meds: medicines.filter((_, i) => i === 1) },
    { time: '6:00 PM', meds: medicines.filter((_, i) => i === 2) },
    { time: '10:00 PM', meds: medicines.filter((_, i) => i === 3) },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${text}`}>Medicine Schedule</h1>
          <p className={`text-sm mt-1 ${sub}`}>Daily medication tracking with AI reminders</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" /> Add Medicine
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Today', value: medicines.length, icon: '💊', color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Taken', value: taken, icon: '✅', color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Remaining', value: medicines.length - taken, icon: '⏰', color: 'text-yellow-500', bg: 'bg-yellow-50' },
          { label: 'Adherence', value: `${adherence}%`, icon: '📊', color: 'text-purple-500', bg: 'bg-purple-50' },
        ].map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.1}>
            <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center text-xl mb-2`}>{s.icon}</div>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className={`text-xs ${sub}`}>{s.label}</p>
          </GlassCard>
        ))}
      </div>

      {/* AI Memory Prediction */}
      <GlassCard hover={false}>
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-yellow-500" />
          <h3 className={`font-bold ${text}`}>AI Memory Prediction</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { med: 'Metformin (Noon)', prob: 87, color: '#F59E0B' },
            { med: 'Atorvastatin (Eve)', prob: 62, color: '#6366F1' },
            { med: 'Evening Reminder', prob: 45, color: '#10B981' },
          ].map(pred => (
            <div key={pred.med} className={`p-4 rounded-xl ${darkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
              <p className={`text-sm font-semibold ${text} mb-3`}>{pred.med}</p>
              <div className="flex justify-between text-xs mb-1">
                <span className={sub}>Forget probability</span>
                <span className="font-bold" style={{ color: pred.color }}>{pred.prob}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${pred.prob}%` }} transition={{ duration: 1 }}
                  className="h-full rounded-full" style={{ backgroundColor: pred.color }} />
              </div>
              <p className={`text-xs mt-2 ${sub}`}>
                {pred.prob > 80 ? '⚠️ High risk — caregiver will be notified' :
                 pred.prob > 60 ? '⚡ Medium risk — reminder will escalate' :
                 '✅ Low risk — standard reminder'}
              </p>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Medicine cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {medicines.map((med, i) => (
          <GlassCard key={med.id} delay={i * 0.1} hover={false}>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0"
                style={{ backgroundColor: `${med.color}15` }}>
                💊
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className={`font-bold ${text}`}>{med.name}</h3>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                    med.taken ? 'bg-emerald-100 text-emerald-600' : 'bg-yellow-100 text-yellow-600'
                  }`}>
                    {med.taken ? '✓ Taken' : 'Pending'}
                  </span>
                </div>
                <p className={`text-sm ${sub}`}>Dose: <span className="font-medium" style={{ color: med.color }}>{med.dose}</span></p>
                <div className="flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-400">{med.time}</span>
                </div>
              </div>
            </div>
            {!med.taken && (
              <button onClick={() => takeMedicine(med.id)}
                className="mt-4 w-full py-2.5 rounded-xl gradient-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                <Check className="w-4 h-4" /> Mark as Taken
              </button>
            )}
          </GlassCard>
        ))}
      </div>

      {/* Daily schedule timeline */}
      <GlassCard hover={false}>
        <div className="flex items-center gap-2 mb-6">
          <Bell className="w-5 h-5 text-blue-500" />
          <h3 className={`font-bold ${text}`}>Daily Medicine Timeline</h3>
        </div>
        <div className="space-y-4">
          {fullSchedule.map((slot, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-16 text-right">
                <span className={`text-xs font-semibold ${sub}`}>{slot.time}</span>
              </div>
              <div className="w-0.5 h-10 bg-gray-200 relative">
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full ${slot.meds[0]?.taken ? 'bg-emerald-400' : 'bg-gray-300'}`} />
              </div>
              <div className="flex gap-2 flex-wrap">
                {slot.meds.map(med => (
                  <div key={med.id} className={`px-3 py-1.5 rounded-xl text-xs font-medium ${
                    med.taken
                      ? 'bg-emerald-100 text-emerald-700'
                      : darkMode ? 'bg-white/10 text-gray-300' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {med.taken ? '✓' : '○'} {med.name} {med.dose}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default Medicines;
