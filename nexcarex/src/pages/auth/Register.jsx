import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Heart, Eye, EyeOff, ArrowLeft, ArrowRight, User, Mail, Lock, Phone, Check } from 'lucide-react';
import toast from 'react-hot-toast';

const roles = [
  { id: 'elderly', label: 'Elderly User', icon: '👴', desc: 'I need daily assistance and health monitoring', color: 'blue' },
  { id: 'family', label: 'Family Member', icon: '👨‍👩‍👧', desc: 'I want to monitor my loved one remotely', color: 'emerald' },
  { id: 'caregiver', label: 'Caregiver', icon: '👨‍⚕️', desc: 'I provide professional care to multiple users', color: 'purple' },
  { id: 'admin', label: 'Administrator', icon: '🛡️', desc: 'I manage the platform and users', color: 'red' },
];

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });

  const handleOtpChange = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[i] = val;
    setOtp(next);
    if (val && i < 5) document.getElementById(`otp-${i + 1}`)?.focus();
  };

  const handleRegister = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const userData = {
      id: Date.now(),
      name: form.name,
      email: form.email,
      role: selectedRole,
      healthScore: selectedRole === 'elderly' ? 75 : null,
    };
    login(userData, `jwt_new_${selectedRole}_${Date.now()}`);
    toast.success(`Welcome to NexCareX, ${form.name.split(' ')[0]}! 🎉`);
    navigate('/dashboard');
    setLoading(false);
  };

  const colorMap = {
    blue: 'border-blue-400 bg-blue-50 text-blue-700',
    emerald: 'border-emerald-400 bg-emerald-50 text-emerald-700',
    purple: 'border-purple-400 bg-purple-50 text-purple-700',
    red: 'border-red-400 bg-red-50 text-red-700',
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center px-4 py-12">
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <motion.div key={i} className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ y: [-10, 10], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-lg">
        <div className="bg-white/95 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/50">
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            {step > 1 ? (
              <button onClick={() => setStep(s => s - 1)} className="p-1 text-gray-400 hover:text-gray-600">
                <ArrowLeft className="w-5 h-5" />
              </button>
            ) : (
              <Link to="/" className="p-1 text-gray-400 hover:text-gray-600">
                <ArrowLeft className="w-5 h-5" />
              </Link>
            )}
            <div className="flex-1">
              <h1 className="text-xl font-bold text-gray-900">Create Account</h1>
              <p className="text-xs text-gray-400">Step {step} of 3</p>
            </div>
            <div className="w-8 h-8 gradient-primary rounded-xl flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" fill="white" />
            </div>
          </div>

          {/* Progress bar */}
          <div className="flex gap-1 mb-8">
            {[1, 2, 3].map(s => (
              <div key={s} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${s <= step ? 'gradient-primary' : 'bg-gray-100'}`} />
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1 — Role Selection */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <h2 className="text-lg font-bold text-gray-900 mb-2">Who are you?</h2>
                <p className="text-sm text-gray-500 mb-6">Select your role to personalize your experience</p>
                <div className="space-y-3">
                  {roles.map(role => (
                    <button
                      key={role.id}
                      onClick={() => setSelectedRole(role.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-200 ${
                        selectedRole === role.id
                          ? colorMap[role.color]
                          : 'border-gray-100 bg-gray-50 hover:border-gray-200'
                      }`}
                    >
                      <span className="text-3xl">{role.icon}</span>
                      <div className="text-left flex-1">
                        <p className="font-semibold text-gray-900">{role.label}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{role.desc}</p>
                      </div>
                      {selectedRole === role.id && (
                        <div className="w-6 h-6 rounded-full bg-current flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setStep(2)}
                  disabled={!selectedRole}
                  className="w-full mt-6 py-3.5 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 disabled:opacity-40 transition-all flex items-center justify-center gap-2"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {/* Step 2 — Details */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <h2 className="text-lg font-bold text-gray-900 mb-2">Your Details</h2>
                <p className="text-sm text-gray-500 mb-6">Set up your personal profile</p>
                <form onSubmit={e => { e.preventDefault(); setStep(3); }} className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text" required placeholder="Full Name"
                      value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm"
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email" required placeholder="Email Address"
                      value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="tel" placeholder="Phone (optional)"
                      value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm"
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showPw ? 'text' : 'password'} required placeholder="Password (min 8 chars)"
                      value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} minLength={8}
                      className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm"
                    />
                    <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <button type="submit" className="w-full py-3.5 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2">
                    Send OTP <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            )}

            {/* Step 3 — OTP */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <h2 className="text-lg font-bold text-gray-900 mb-2">Verify Your Email</h2>
                <p className="text-sm text-gray-500 mb-2">Enter the 6-digit code sent to</p>
                <p className="text-sm font-semibold text-blue-600 mb-8">{form.email}</p>

                <div className="flex gap-2 justify-center mb-8">
                  {otp.map((digit, i) => (
                    <input
                      key={i} id={`otp-${i}`} type="text" maxLength={1}
                      value={digit} onChange={e => handleOtpChange(i, e.target.value)}
                      className="w-12 h-12 text-center text-xl font-bold border-2 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  ))}
                </div>

                <p className="text-center text-xs text-gray-400 mb-6">
                  Demo: use code <span className="font-bold text-blue-600">123456</span>
                </p>

                <button
                  onClick={handleRegister}
                  disabled={loading || otp.join('').length < 6}
                  className="w-full py-3.5 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 disabled:opacity-40 transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                  ) : (
                    <><Check className="w-4 h-4" /> Complete Registration</>
                  )}
                </button>

                <button className="w-full mt-3 py-2.5 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-xl transition-colors">
                  Resend Code
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 font-semibold hover:text-blue-700">Sign In</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
