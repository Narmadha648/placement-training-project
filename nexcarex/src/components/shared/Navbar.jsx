import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  Bell, Moon, Sun, Menu, X, Heart, User, LogOut,
  Settings, ChevronDown, Zap
} from 'lucide-react';

const Navbar = ({ transparent = false }) => {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode, unreadCount, notifications, markNotificationRead } = useApp();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { label: 'Features', href: '/#features' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'AI Capabilities', href: '/#ai' },
    { label: 'Accessibility', href: '/#accessibility' },
  ];

  const bg = transparent
    ? 'bg-transparent'
    : darkMode
    ? 'bg-gray-900/90 backdrop-blur-xl border-b border-white/10'
    : 'bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-glow-blue">
              <Heart className="w-5 h-5 text-white" fill="white" />
            </div>
            <span className={`text-xl font-bold ${transparent || darkMode ? 'text-white' : 'text-gray-900'}`}>
              Nex<span className="text-gradient">Care</span>X
            </span>
          </Link>

          {/* Desktop Nav Links (only on landing) */}
          {!user && (
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-blue-500 ${
                    transparent || darkMode ? 'text-white/80' : 'text-gray-600'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Dark mode toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-xl transition-colors ${
                transparent || darkMode
                  ? 'text-white/70 hover:bg-white/10'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {user ? (
              <>
                {/* Notifications */}
                <div className="relative">
                  <button
                    onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                    className={`relative p-2 rounded-xl transition-colors ${
                      darkMode ? 'text-white/70 hover:bg-white/10' : 'text-gray-500 hover:bg-gray-100'
                    }`}
                    aria-label="Notifications"
                  >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                  <AnimatePresence>
                    {notifOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className={`absolute right-0 top-12 w-80 rounded-2xl shadow-2xl border overflow-hidden z-50 ${
                          darkMode ? 'bg-gray-800 border-white/10' : 'bg-white border-gray-100'
                        }`}
                      >
                        <div className={`p-4 border-b ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
                          <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Notifications</h3>
                        </div>
                        <div className="max-h-72 overflow-y-auto">
                          {notifications.map(n => (
                            <div
                              key={n.id}
                              onClick={() => markNotificationRead(n.id)}
                              className={`p-3 flex items-start gap-3 cursor-pointer transition-colors ${
                                !n.read
                                  ? darkMode ? 'bg-blue-900/20' : 'bg-blue-50'
                                  : darkMode ? 'hover:bg-white/5' : 'hover:bg-gray-50'
                              }`}
                            >
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${
                                n.priority === 'high' ? 'bg-red-100 text-red-600' :
                                n.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                                'bg-green-100 text-green-600'
                              }`}>
                                {n.type === 'medicine' ? '💊' : n.type === 'meal' ? '🍽️' : n.type === 'appointment' ? '🏥' : '🏃'}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{n.message}</p>
                                <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{n.time}</p>
                              </div>
                              {!n.read && <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1" />}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Profile */}
                <div className="relative">
                  <button
                    onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                    className={`flex items-center gap-2 pl-1 pr-3 py-1 rounded-xl transition-colors ${
                      darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold">
                      {user.name?.[0] || 'U'}
                    </div>
                    <span className={`text-sm font-medium hidden sm:block ${darkMode ? 'text-white' : 'text-gray-700'}`}>
                      {user.name?.split(' ')[0]}
                    </span>
                    <ChevronDown className={`w-4 h-4 ${darkMode ? 'text-white/60' : 'text-gray-400'}`} />
                  </button>
                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className={`absolute right-0 top-12 w-52 rounded-2xl shadow-2xl border overflow-hidden z-50 ${
                          darkMode ? 'bg-gray-800 border-white/10' : 'bg-white border-gray-100'
                        }`}
                      >
                        <div className={`p-3 border-b ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
                          <p className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>{user.name}</p>
                          <p className={`text-xs capitalize ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{user.role} Account</p>
                        </div>
                        {[
                          { icon: User, label: 'Profile', action: () => navigate('/dashboard') },
                          { icon: Settings, label: 'Settings', action: () => navigate('/dashboard') },
                          { icon: Zap, label: 'AI Features', action: () => navigate('/dashboard') },
                        ].map(item => (
                          <button
                            key={item.label}
                            onClick={() => { item.action(); setProfileOpen(false); }}
                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                              darkMode ? 'text-gray-300 hover:bg-white/5' : 'text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <item.icon className="w-4 h-4" />
                            {item.label}
                          </button>
                        ))}
                        <div className={`border-t ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                          >
                            <LogOut className="w-4 h-4" />
                            Sign Out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/login"
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    transparent ? 'text-white/80 hover:text-white hover:bg-white/10' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-xl text-sm font-semibold gradient-primary text-white hover:opacity-90 transition-opacity shadow-glow-blue"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile menu */}
            <button
              className={`md:hidden p-2 rounded-xl ${transparent || darkMode ? 'text-white' : 'text-gray-600'}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-t ${darkMode ? 'bg-gray-900 border-white/10' : 'bg-white border-gray-200'}`}
          >
            <div className="px-4 py-3 space-y-1">
              {!user && navLinks.map(link => (
                <a key={link.label} href={link.href} className={`block px-3 py-2 rounded-lg text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {link.label}
                </a>
              ))}
              {!user && (
                <div className="flex gap-2 pt-2">
                  <Link to="/login" className="flex-1 text-center px-4 py-2 rounded-xl border border-blue-500 text-blue-500 text-sm font-medium">Sign In</Link>
                  <Link to="/register" className="flex-1 text-center px-4 py-2 rounded-xl gradient-primary text-white text-sm font-semibold">Get Started</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
