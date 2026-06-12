import { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../../components/shared/GlassCard';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Moon, Sun, Type, Contrast, Bell, Shield, User, Palette } from 'lucide-react';
import toast from 'react-hot-toast';

const Toggle = ({ checked, onChange, label, desc, icon: Icon, color = 'blue' }) => {
  const { darkMode } = useApp();
  const colorMap = {
    blue: 'bg-blue-500',
    emerald: 'bg-emerald-500',
    purple: 'bg-purple-500',
    yellow: 'bg-yellow-500',
  };
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${darkMode ? 'bg-white/10' : 'bg-gray-100'}`}>
          <Icon className="w-4 h-4 text-gray-500" />
        </div>
        <div>
          <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{label}</p>
          {desc && <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{desc}</p>}
        </div>
      </div>
      <button
        onClick={onChange}
        className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${checked ? colorMap[color] : 'bg-gray-200'}`}
      >
        <motion.div animate={{ x: checked ? 22 : 2 }} transition={{ duration: 0.2 }}
          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow" />
      </button>
    </div>
  );
};

const Settings = () => {
  const { user } = useAuth();
  const { darkMode, toggleDarkMode, largeFont, toggleLargeFont, highContrast, toggleHighContrast } = useApp();
  const [notifications, setNotifications] = useState({ push: true, sms: false, email: true, inApp: true });
  const text = darkMode ? 'text-white' : 'text-gray-900';
  const sub = darkMode ? 'text-gray-400' : 'text-gray-500';
  const divider = darkMode ? 'divide-white/10' : 'divide-gray-100';

  const save = () => toast.success('Settings saved! ✅');

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>Settings</h1>
        <p className={`text-sm mt-1 ${sub}`}>Personalize your NexCareX experience</p>
      </div>

      {/* Profile */}
      <GlassCard hover={false}>
        <div className="flex items-center gap-2 mb-4">
          <User className="w-4 h-4 text-blue-500" />
          <h3 className={`font-bold ${text}`}>Profile</h3>
        </div>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
            {user?.name?.[0] || 'U'}
          </div>
          <div>
            <p className={`font-bold ${text}`}>{user?.name}</p>
            <p className={`text-sm ${sub} capitalize`}>{user?.role} Account</p>
            <p className={`text-xs ${sub}`}>{user?.email}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input defaultValue={user?.name} className={`px-3 py-2 rounded-xl border text-sm focus:outline-none focus:border-blue-400 ${darkMode ? 'bg-white/5 border-white/10 text-white' : 'border-gray-200'}`} placeholder="Full Name" />
          <input defaultValue={user?.email} className={`px-3 py-2 rounded-xl border text-sm focus:outline-none focus:border-blue-400 ${darkMode ? 'bg-white/5 border-white/10 text-white' : 'border-gray-200'}`} placeholder="Email" />
          <input placeholder="Phone Number" className={`px-3 py-2 rounded-xl border text-sm focus:outline-none focus:border-blue-400 ${darkMode ? 'bg-white/5 border-white/10 text-white' : 'border-gray-200'}`} />
          <input placeholder="Date of Birth" type="date" className={`px-3 py-2 rounded-xl border text-sm focus:outline-none focus:border-blue-400 ${darkMode ? 'bg-white/5 border-white/10 text-white' : 'border-gray-200'}`} />
        </div>
      </GlassCard>

      {/* Accessibility */}
      <GlassCard hover={false}>
        <div className="flex items-center gap-2 mb-4">
          <Palette className="w-4 h-4 text-purple-500" />
          <h3 className={`font-bold ${text}`}>Accessibility & Display</h3>
        </div>
        <div className={`divide-y ${divider}`}>
          <Toggle checked={darkMode} onChange={toggleDarkMode} label="Dark Mode" desc="Easy on the eyes at night" icon={darkMode ? Moon : Sun} color="blue" />
          <Toggle checked={largeFont} onChange={toggleLargeFont} label="Large Font" desc="Increase text size for easier reading" icon={Type} color="emerald" />
          <Toggle checked={highContrast} onChange={toggleHighContrast} label="High Contrast" desc="Better visibility for visual impairments" icon={Contrast} color="purple" />
        </div>
      </GlassCard>

      {/* Notifications */}
      <GlassCard hover={false}>
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-4 h-4 text-yellow-500" />
          <h3 className={`font-bold ${text}`}>Notification Preferences</h3>
        </div>
        <div className={`divide-y ${divider}`}>
          <Toggle checked={notifications.push} onChange={() => setNotifications(p => ({ ...p, push: !p.push }))} label="Push Notifications" desc="Real-time alerts on this device" icon={Bell} color="yellow" />
          <Toggle checked={notifications.sms} onChange={() => setNotifications(p => ({ ...p, sms: !p.sms }))} label="SMS Alerts" desc="Text message for critical reminders" icon={Bell} color="blue" />
          <Toggle checked={notifications.email} onChange={() => setNotifications(p => ({ ...p, email: !p.email }))} label="Email Reports" desc="Weekly and monthly health summaries" icon={Bell} color="emerald" />
          <Toggle checked={notifications.inApp} onChange={() => setNotifications(p => ({ ...p, inApp: !p.inApp }))} label="In-App Alerts" desc="Notifications inside the app" icon={Bell} color="purple" />
        </div>
      </GlassCard>

      {/* Security */}
      <GlassCard hover={false}>
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-4 h-4 text-red-500" />
          <h3 className={`font-bold ${text}`}>Security</h3>
        </div>
        <div className="space-y-3">
          <button className={`w-full text-left flex items-center justify-between p-3 rounded-xl transition-colors ${darkMode ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}>
            <span className={`text-sm ${text}`}>Change Password</span>
            <span className={sub}>→</span>
          </button>
          <button className={`w-full text-left flex items-center justify-between p-3 rounded-xl transition-colors ${darkMode ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}>
            <span className={`text-sm ${text}`}>Two-Factor Authentication</span>
            <span className="text-xs bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded-full">Enabled</span>
          </button>
          <button className={`w-full text-left flex items-center justify-between p-3 rounded-xl transition-colors ${darkMode ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}>
            <span className={`text-sm ${text}`}>Active Sessions</span>
            <span className={`text-xs ${sub}`}>2 devices →</span>
          </button>
          <button className={`w-full text-left flex items-center justify-between p-3 rounded-xl transition-colors ${darkMode ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}>
            <span className={`text-sm ${text}`}>Audit Log</span>
            <span className={`text-xs ${sub}`}>View history →</span>
          </button>
        </div>
      </GlassCard>

      <button onClick={save} className="w-full py-3.5 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 transition-opacity shadow-glow-blue">
        Save All Settings
      </button>
    </div>
  );
};

export default Settings;
