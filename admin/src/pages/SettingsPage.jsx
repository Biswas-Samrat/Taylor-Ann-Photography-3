import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Lock, Mail, User, ShieldCheck, Eye, EyeOff, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function SettingsPage() {
  const { user, login } = useAuth();
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      newEmail: user?.email || '',
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const newPassword = watch('newPassword');

  const onSubmit = async (data) => {
    setLoading(true);
    setSuccess(false);
    try {
      const payload = {
        currentPassword: data.currentPassword,
        name: data.name,
        newEmail: data.newEmail,
      };
      if (data.newPassword) {
        payload.newPassword = data.newPassword;
      }

      const res = await api.put('/auth/credentials', payload);
      if (res.data.success) {
        // Update token and user in localStorage
        if (res.data.token) {
          localStorage.setItem('tap_admin_token', res.data.token);
          localStorage.setItem('tap_admin_user', JSON.stringify(res.data.user));
        }
        setSuccess(true);
        toast.success('Credentials updated successfully!');
        reset({
          name: res.data.user?.name || '',
          newEmail: res.data.user?.email || '',
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        });
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update credentials.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputCls = (err) =>
    `w-full font-sans text-sm text-charcoal bg-cream border px-4 py-3 focus:outline-none focus:border-gold transition-colors duration-200 ${
      err ? 'border-red-400' : 'border-beige'
    }`;

  return (
    <>
      <Helmet><title>Settings — Admin</title></Helmet>

      <div className="mb-8">
        <h1 className="font-serif text-charcoal text-3xl mb-1">Account Settings</h1>
        <p className="font-sans text-muted text-sm">Update your admin login credentials securely.</p>
      </div>

      <div className="max-w-2xl">
        {/* Current Info Card */}
        <motion.div
          initial="hidden" animate="show" variants={fadeUp}
          className="bg-white border border-beige p-6 mb-6 flex items-center gap-5"
        >
          <div className="w-14 h-14 bg-charcoal rounded-full flex items-center justify-center shrink-0">
            <User size={24} className="text-gold" strokeWidth={1.5} />
          </div>
          <div>
            <p className="font-serif text-charcoal text-lg">{user?.name || 'Admin'}</p>
            <p className="font-sans text-muted text-sm">{user?.email}</p>
            <span className="inline-flex items-center gap-1.5 mt-1 font-sans text-xs text-green-700 bg-green-50 px-2 py-0.5">
              <ShieldCheck size={11} /> Administrator
            </span>
          </div>
        </motion.div>

        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 px-5 py-4 mb-6 font-sans text-sm"
          >
            <CheckCircle size={18} />
            Credentials updated successfully. Use your new login details next time.
          </motion.div>
        )}

        <motion.div
          initial="hidden" animate="show" variants={{ ...fadeUp, show: { ...fadeUp.show, transition: { duration: 0.5, delay: 0.1 } } }}
          className="bg-white border border-beige p-8"
        >
          <h2 className="font-serif text-charcoal text-xl mb-6">Update Credentials</h2>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            {/* Name */}
            <div>
              <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                Display Name
              </label>
              <div className="relative">
                <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  {...register('name', { required: 'Name is required' })}
                  placeholder="Taylor Ann"
                  className={`${inputCls(errors.name)} pl-10`}
                />
              </div>
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>

            {/* New Email */}
            <div>
              <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                Email Address
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  {...register('newEmail', {
                    required: 'Email is required',
                    pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email address' },
                  })}
                  type="email"
                  placeholder="admin@example.com"
                  className={`${inputCls(errors.newEmail)} pl-10`}
                />
              </div>
              {errors.newEmail && <p className="text-red-500 text-xs mt-1">{errors.newEmail.message}</p>}
            </div>

            <div className="border-t border-beige pt-5">
              <p className="font-sans text-xs tracking-widest uppercase text-muted mb-4">
                Change Password (leave blank to keep current)
              </p>

              {/* New Password */}
              <div className="space-y-5">
                <div>
                  <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                    New Password
                  </label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                    <input
                      {...register('newPassword', {
                        minLength: { value: 8, message: 'Minimum 8 characters' },
                      })}
                      type={showNew ? 'text' : 'password'}
                      placeholder="New password (min 8 chars)"
                      className={`${inputCls(errors.newPassword)} pl-10 pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew(v => !v)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-charcoal transition-colors"
                    >
                      {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {errors.newPassword && <p className="text-red-500 text-xs mt-1">{errors.newPassword.message}</p>}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                    <input
                      {...register('confirmPassword', {
                        validate: (v) => !newPassword || v === newPassword || 'Passwords do not match',
                      })}
                      type={showNew ? 'text' : 'password'}
                      placeholder="Repeat new password"
                      className={`${inputCls(errors.confirmPassword)} pl-10`}
                    />
                  </div>
                  {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
                </div>
              </div>
            </div>

            {/* Current Password — always required */}
            <div className="border-t border-beige pt-5">
              <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                Current Password <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  {...register('currentPassword', { required: 'Current password is required to save changes' })}
                  type={showCurrent ? 'text' : 'password'}
                  placeholder="Enter your current password to confirm"
                  className={`${inputCls(errors.currentPassword)} pl-10 pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent(v => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-charcoal transition-colors"
                >
                  {showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.currentPassword && <p className="text-red-500 text-xs mt-1">{errors.currentPassword.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-charcoal text-cream font-sans font-medium py-4 text-sm tracking-widest uppercase hover:bg-gold hover:text-charcoal transition-colors duration-300 disabled:opacity-60 mt-2"
            >
              {loading ? 'Saving Changes...' : 'Save Changes'}
            </button>
          </form>
        </motion.div>

        <p className="font-sans text-xs text-muted text-center mt-6">
          For security, you must enter your current password to make any changes.
        </p>
      </div>
    </>
  );
}
