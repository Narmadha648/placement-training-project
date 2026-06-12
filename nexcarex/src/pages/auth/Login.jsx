import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Heart, Eye, EyeOff, ArrowLeft, Lock, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

const demoAccounts = [
  { role: 'elderly', name: 'Margaret Johnson', email: 'elderly@demo.com', healthScore: 82 },
  { role: 'family', name: 'Sarah Johnson', email: 'family@demo.com', healthScore: null },
  { role: 'caregiver', name: 'Dr. Emily Chen', email: 'caregiver@demo.com', healthScore: null },
  { role: 'admin', name: 'Admin User', email: 'admin@demo.com', healthScore: null },
];

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));

    const found = demoAccounts.find(a => a.email === email.toLowerCase());
    if (found && password.length >= 4) {
      login({ ...found, id: Date.now() }, `jwt_mock_token_${found.role}_${Date.now()}`);
      toast.success(`Welcome back, ${found.name.split(' ')[0]}!`);
      navigate('/dashboard');
    } else {
      toast.error('Invalid credentials. Try a demo account below.');
    }
    setLoading(false);
  };

  const quickLogin = (account) => {
    setEmail(account.email);
    setPassword('demo1234');
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center px-4">
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ y: [-10, 10], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        {/* Card */}
        <div className="bg-white/95 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/50">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mb-8">
            <ArrowLeft className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-400 hover:text-gray-600 transition-colors">Back to Home</span>
          </Link>

          <div className="text-center mb-8">
            <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow-blue">
              <Heart className="w-8 h-8 text-white" fill="white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
            <p className="text-gray-500 text-sm mt-1">Sign in to NexCareX</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm transition-all"
                  required
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                <span className="text-gray-600">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-blue-600 hover:text-blue-700 font-medium">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2 shadow-glow-blue"
            >
              {loading ? (
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
              ) : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 font-semibold hover:text-blue-700">
              Create Account
            </Link>
          </p>

          {/* Demo accounts */}
          <div className="mt-6 border-t border-gray-100 pt-6">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider text-center mb-3">Quick Demo Login</p>
            <div className="grid grid-cols-2 gap-2">
              {demoAccounts.map(acc => (
                <button
                  key={acc.role}
                  onClick={() => quickLogin(acc)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all hover:scale-105 ${
                    acc.role === 'elderly' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                    acc.role === 'family' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                    acc.role === 'caregiver' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                    'bg-red-50 text-red-700 border-red-200'
                  }`}
                >
                  {acc.role === 'elderly' ? '👴' : acc.role === 'family' ? '👨‍👩‍👧' : acc.role === 'caregiver' ? '👨‍⚕️' : '🛡️'} {acc.role.charAt(0).toUpperCase() + acc.role.slice(1)}
                </button>
              ))}
            </div>
            <p className="text-center text-xs text-gray-400 mt-2">Click role to fill credentials, then Sign In</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
