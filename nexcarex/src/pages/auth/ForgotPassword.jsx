import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Mail, ArrowLeft, Check } from 'lucide-react';
import toast from 'react-hot-toast';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setSent(true);
    toast.success('Reset link sent to your email!');
    setLoading(false);
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="bg-white/95 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/50">
          <Link to="/login" className="flex items-center gap-2 text-gray-400 hover:text-gray-600 text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Sign In
          </Link>

          <div className="text-center mb-8">
            <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow-blue">
              {sent ? <Check className="w-8 h-8 text-white" /> : <Heart className="w-8 h-8 text-white" fill="white" />}
            </div>
            <h1 className="text-2xl font-bold text-gray-900">{sent ? 'Check Your Email' : 'Forgot Password?'}</h1>
            <p className="text-gray-500 text-sm mt-1">
              {sent ? `We sent a reset link to ${email}` : 'Enter your email to reset your password'}
            </p>
          </div>

          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email" required value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm"
                />
              </div>
              <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 disabled:opacity-60 transition-opacity flex items-center justify-center">
                {loading ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                ) : 'Send Reset Link'}
              </button>
            </form>
          ) : (
            <div className="space-y-3">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                <p className="text-emerald-700 text-sm">Reset link expires in 15 minutes</p>
              </div>
              <button onClick={() => setSent(false)} className="w-full py-3 text-sm text-blue-600 hover:bg-blue-50 rounded-xl transition-colors font-medium">
                Resend Email
              </button>
            </div>
          )}

          <p className="text-center text-sm text-gray-500 mt-6">
            Remember your password?{' '}
            <Link to="/login" className="text-blue-600 font-semibold hover:text-blue-700">Sign In</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
