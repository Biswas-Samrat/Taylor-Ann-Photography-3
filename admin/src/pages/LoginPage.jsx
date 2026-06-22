import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Eye, EyeOff, Camera, Lock, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { user, login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm();

  if (user) return <Navigate to="/dashboard" replace />;

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    const result = await login(data.email, data.password);
    if (!result.success) {
      setError(result.message || 'Invalid credentials.');
    }
    setLoading(false);
  };

  const inputCls = (err) =>
    `w-full font-sans bg-[#FAF7F2] border text-[#2C2C2C] px-4 py-3.5 text-sm placeholder:text-[#8A8078]/60 focus:outline-none transition-all duration-200 rounded-sm ${
      err ? 'border-red-400 focus:border-red-400' : 'border-[#E8DDD0] focus:border-[#C9A96E] focus:bg-white'
    }`;

  return (
    <>
      <Helmet><title>Admin Login — Taylor Ann Photography</title></Helmet>

      <div className="min-h-screen flex">
        {/* Left panel — decorative */}
        <div className="hidden lg:flex lg:w-1/2 relative bg-[#2C2C2C] flex-col justify-between p-12 overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute border border-white rounded-full"
                style={{
                  width: `${(i + 1) * 80}px`,
                  height: `${(i + 1) * 80}px`,
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              />
            ))}
          </div>

          {/* Top logo */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#C9A96E] rounded-full flex items-center justify-center">
              <Camera size={18} className="text-white" strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-serif text-white font-semibold leading-tight">Taylor Ann</p>
              <p className="font-sans text-[10px] text-[#C9A96E] tracking-[0.2em] uppercase">Photography</p>
            </div>
          </div>

          {/* Center quote */}
          <div className="relative z-10">
            <div className="w-12 h-0.5 bg-[#C9A96E] mb-6" />
            <blockquote className="font-serif text-white/90 text-3xl leading-relaxed mb-4">
              "Light is the most<br />
              <span className="italic text-[#C9A96E]">powerful</span> thing<br />
              in photography."
            </blockquote>
            <p className="font-sans text-white/40 text-sm tracking-widest uppercase">
              — Taylor Ann
            </p>
          </div>

          {/* Bottom stat */}
          <div className="relative z-10 grid grid-cols-3 gap-6">
            {[
              { num: '500+', label: 'Sessions' },
              { num: '10+', label: 'Years' },
              { num: '100%', label: 'Happiness' },
            ].map(item => (
              <div key={item.label}>
                <p className="font-serif text-[#C9A96E] text-2xl">{item.num}</p>
                <p className="font-sans text-white/40 text-xs tracking-widest uppercase">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right panel — login form */}
        <div className="flex-1 bg-[#FAF7F2] flex items-center justify-center px-6 py-12">
          <motion.div
            className="w-full max-w-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Mobile logo */}
            <div className="flex lg:hidden items-center gap-3 mb-10">
              <div className="w-10 h-10 bg-[#2C2C2C] rounded-full flex items-center justify-center">
                <Camera size={18} className="text-[#C9A96E]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-serif text-[#2C2C2C] font-semibold leading-tight">Taylor Ann</p>
                <p className="font-sans text-[10px] text-[#8A8078] tracking-[0.2em] uppercase">Photography</p>
              </div>
            </div>

            {/* Heading */}
            <div className="mb-8">
              <div className="w-10 h-10 bg-[#2C2C2C] rounded-lg flex items-center justify-center mb-5">
                <Lock size={18} className="text-[#C9A96E]" strokeWidth={1.5} />
              </div>
              <h1 className="font-serif text-[#2C2C2C] text-3xl mb-1">Welcome back</h1>
              <p className="font-sans text-[#8A8078] text-sm">Sign in to your admin panel</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              {/* Email */}
              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-[#2C2C2C]/60 mb-2 block">
                  Email Address
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A8078]" />
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' },
                    })}
                    type="email"
                    id="admin-email"
                    placeholder="admin@example.com"
                    className={`${inputCls(errors.email)} pl-10`}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-[#2C2C2C]/60 mb-2 block">
                  Password
                </label>
                <div className="relative">
                  <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A8078]" />
                  <input
                    {...register('password', { required: 'Password is required' })}
                    type={showPass ? 'text' : 'password'}
                    id="admin-password"
                    placeholder="••••••••"
                    className={`${inputCls(errors.password)} pl-10 pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(v => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8A8078] hover:text-[#2C2C2C] transition-colors"
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
              </div>

              {/* Error */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 border border-red-200 text-red-700 font-sans text-sm px-4 py-3 rounded-sm flex items-center gap-2"
                >
                  <Lock size={14} className="shrink-0" />
                  {error}
                </motion.div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 flex items-center justify-center gap-2 bg-[#2C2C2C] text-white font-sans font-medium py-4 text-sm tracking-widest uppercase hover:bg-[#C9A96E] hover:text-[#2C2C2C] transition-all duration-300 disabled:opacity-60 rounded-sm"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Signing In...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Sign In
                    <ArrowRight size={16} />
                  </span>
                )}
              </button>
            </form>

            <p className="text-center font-sans text-xs text-[#8A8078] mt-8">
              © {new Date().getFullYear()} Taylor Ann Photography. All rights reserved.
            </p>
          </motion.div>
        </div>
      </div>
    </>
  );
}
