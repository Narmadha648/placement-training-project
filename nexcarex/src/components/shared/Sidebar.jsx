import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  Heart, Home, Pill, Calendar, MessageCircle, BarChart2,
  Users, Settings, LogOut, ChevronLeft, ChevronRight,
  Bell, Activity, Brain, Shield, Zap
} from 'lucide-react';

const navItems = {
  elderly: [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Pill, label: 'Medicines', path: '/dashboard/medicines' },
    { icon: Calendar, label: 'Calendar', path: '/dashboard/calendar' },
    { icon: Activity, label: 'Health Score', path: '/dashboard/health' },
    { icon: MessageCircle, label: 'AI Assistant', path: '/dashboard/chat' },
    { icon: Bell, label: 'Reminders', path: '/dashboard/reminders' },
    { icon: BarChart2, label: 'Reports', path: '/dashboard/reports' },
    { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
  ],
  family: [
    { icon: Home, label: 'Family Hub', path: '/dashboard' },
    { icon: Users, label: 'My Elderly', path: '/dashboard/elderly' },
    { icon: Activity, label: 'Health Monitor', path: '/dashboard/health' },
    { icon: Bell, label: 'Alerts', path: '/dashboard/alerts' },
    { icon: BarChart2, label: 'Reports', path: '/dashboard/reports' },
    { icon: Calendar, label: 'Calendar', path: '/dashboard/calendar' },
    { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
  ],
  caregiver: [
    { icon: Home, label: 'Overview', path: '/dashboard' },
    { icon: Users, label: 'Patients', path: '/dashboard/patients' },
    { icon: Bell, label: 'Critical Alerts', path: '/dashboard/alerts' },
    { icon: Calendar, label: 'Appointments', path: '/dashboard/calendar' },
    { icon: Activity, label: 'Analytics', path: '/dashboard/analytics' },
    { icon: BarChart2, label: 'Reports', path: '/dashboard/reports' },
    { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
  ],
  admin: [
    { icon: Home, label: 'Admin Home', path: '/dashboard' },
    { icon: Users, label: 'Users', path: '/dashboard/users' },
    { icon: Brain, label: 'ML Models', path: '/dashboard/ml-models' },
    { icon: Zap, label: 'Analytics', path: '/dashboard/analytics' },
    { icon: Shield, label: 'Security', path: '/dashboard/security' },
    { icon: Bell, label: 'Notifications', path: '/dashboard/notifications' },
    { icon: Settings, label: 'System', path: '/dashboard/system' },
  ],
};

const Sidebar = () => {
  const { user, logout } = useAuth();
  const { darkMode } = useApp();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const role = user?.role || 'elderly';
  const items = navItems[role] || navItems.elderly;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const base = darkMode
    ? 'bg-gray-900 border-white/10 text-white'
    : 'bg-white border-gray-200 text-gray-900';

  const activeClass = darkMode
    ? 'bg-blue-600 text-white shadow-glow-blue'
    : 'bg-blue-50 text-blue-600 font-semibold';

  const inactiveClass = darkMode
    ? 'text-gray-400 hover:bg-white/5 hover:text-white'
    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800';

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed left-0 top-0 bottom-0 z-40 border-r flex flex-col pt-16 ${base} overflow-hidden`}
    >
      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`absolute top-20 -right-3 w-6 h-6 rounded-full border flex items-center justify-center text-xs shadow-md z-10 ${
          darkMode ? 'bg-gray-800 border-white/10 text-white' : 'bg-white border-gray-200 text-gray-600'
        }`}
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>

      {/* User role badge */}
      <div className={`px-4 py-3 border-b ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
        <AnimatePresence mode="wait">
          {!collapsed ? (
            <motion.div
              key="expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {user?.name?.[0] || 'U'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{user?.name?.split(' ')[0]}</p>
                <p className={`text-xs capitalize px-2 py-0.5 rounded-full w-fit mt-0.5 ${
                  role === 'elderly' ? 'bg-blue-100 text-blue-600' :
                  role === 'family' ? 'bg-emerald-100 text-emerald-600' :
                  role === 'caregiver' ? 'bg-purple-100 text-purple-600' :
                  'bg-red-100 text-red-600'
                }`}>{role}</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="collapsed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center"
            >
              <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-sm">
                {user?.name?.[0] || 'U'}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto scrollbar-hide">
        {items.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/dashboard'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                isActive ? activeClass : inactiveClass
              }`
            }
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="text-sm font-medium whitespace-nowrap overflow-hidden"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className={`p-2 border-t ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-red-400 hover:bg-red-50 hover:text-red-500 transition-colors"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm font-medium"
              >
                Sign Out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* NexCareX branding at bottom */}
      {!collapsed && (
        <div className={`px-4 pb-4 pt-2 border-t ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-blue-500" fill="currentColor" />
            <span className="text-xs font-semibold text-gradient">NexCareX</span>
          </div>
          <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>AI-Powered Care</p>
        </div>
      )}
    </motion.aside>
  );
};

export default Sidebar;
