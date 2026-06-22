import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Check } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

const SESSION_TYPES = [
  'Wedding', 'Engagement', 'Family Portraits', 'Maternity',
  'Newborn', 'Senior Portraits', 'Mini Session', 'Other',
];

export default function BookingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await api.post('/bookings', data);
      setSubmitted(true);
      reset();
    } catch {
      toast.error('Something went wrong. Please try again or contact me directly.');
    } finally {
      setLoading(false);
    }
  };

  const inputCls = (err) =>
    `w-full font-sans text-charcoal bg-cream border px-5 py-4 text-sm placeholder:text-muted/60 focus:outline-none focus:border-gold transition-colors duration-300 ${
      err ? 'border-red-400' : 'border-beige'
    }`;

  if (submitted) {
    return (
      <>
        <Helmet><title>Booking Request Sent — Taylor Ann Photography</title></Helmet>
        <div className="min-h-screen bg-cream flex items-center justify-center px-6">
          <motion.div
            className="text-center max-w-lg"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-8">
              <Check size={28} className="text-charcoal" />
            </div>
            <h1 className="font-serif text-charcoal text-4xl mb-4">Request Received!</h1>
            <div className="gold-divider mx-auto mb-6" />
            <p className="font-sans text-muted leading-relaxed mb-8">
              Thank you for reaching out! I will review your request and get back to you within
              24 hours to confirm your date and discuss next steps.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="font-sans text-sm tracking-widest uppercase border border-charcoal text-charcoal px-8 py-4 hover:bg-charcoal hover:text-cream transition-colors duration-300"
            >
              Submit Another Request
            </button>
          </motion.div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Book a Session — Taylor Ann Photography</title>
        <meta name="description" content="Book your wedding, engagement, or portrait session with Taylor Ann Photography." />
      </Helmet>

      {/* Header */}
      <div className="bg-charcoal py-28 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="font-sans text-gold tracking-[0.3em] uppercase text-xs mb-4">Let&apos;s Connect</p>
          <h1 className="font-serif text-cream text-5xl md:text-7xl">Book a Session</h1>
        </motion.div>
      </div>

      <section className="section-padding bg-cream">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-5 gap-16">
            {/* Info panel */}
            <div className="md:col-span-2 space-y-8">
              <div>
                <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-3">What Happens Next</p>
                <h2 className="font-serif text-charcoal text-3xl leading-tight mb-4">
                  Simple &amp; Easy Process
                </h2>
                <div className="gold-divider mb-6" />
              </div>
              {[
                { step: '01', title: 'Submit Your Request', desc: 'Fill out the form with your details and preferred date.' },
                { step: '02', title: 'I Confirm Your Date', desc: 'I will review and respond within 24 hours.' },
                { step: '03', title: 'Sign &amp; Deposit', desc: 'A contract and 25% retainer secures your date.' },
                { step: '04', title: 'We Create Magic', desc: 'Relax and enjoy — I will handle the rest.' },
              ].map(item => (
                <div key={item.step} className="flex gap-4">
                  <span className="font-serif text-gold text-2xl leading-none mt-0.5 shrink-0">{item.step}</span>
                  <div>
                    <p className="font-sans text-charcoal font-medium text-sm mb-1"
                      dangerouslySetInnerHTML={{ __html: item.title }} />
                    <p className="font-sans text-muted text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <motion.div
              className="md:col-span-3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                      First Name *
                    </label>
                    <input
                      {...register('firstName', { required: 'Required' })}
                      placeholder="Jane"
                      className={inputCls(errors.firstName)}
                    />
                    {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
                  </div>
                  <div>
                    <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                      Last Name *
                    </label>
                    <input
                      {...register('lastName', { required: 'Required' })}
                      placeholder="Smith"
                      className={inputCls(errors.lastName)}
                    />
                    {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                    Email Address *
                  </label>
                  <input
                    {...register('email', { required: 'Required', pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' } })}
                    type="email"
                    placeholder="jane@example.com"
                    className={inputCls(errors.email)}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                    Phone Number
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    placeholder="(312) 555-0100"
                    className={inputCls(false)}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                      Session Type *
                    </label>
                    <select
                      {...register('sessionType', { required: 'Required' })}
                      className={inputCls(errors.sessionType) + ' appearance-none cursor-pointer'}
                    >
                      <option value="">Select a type</option>
                      {SESSION_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.sessionType && <p className="text-red-500 text-xs mt-1">{errors.sessionType.message}</p>}
                  </div>
                  <div>
                    <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                      Preferred Date *
                    </label>
                    <input
                      {...register('date', { required: 'Required' })}
                      type="date"
                      className={inputCls(errors.date)}
                    />
                    {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                    Location / Venue
                  </label>
                  <input
                    {...register('location')}
                    placeholder="City, venue name, or area"
                    className={inputCls(false)}
                  />
                </div>

                <div>
                  <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                    Tell Me About Your Vision *
                  </label>
                  <textarea
                    {...register('message', { required: 'Required', minLength: { value: 20, message: 'Please add more detail' } })}
                    rows={5}
                    placeholder="Tell me about your day, your style, what matters most to you..."
                    className={inputCls(errors.message) + ' resize-none'}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                </div>

                <div>
                  <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">
                    How Did You Hear About Me?
                  </label>
                  <select {...register('referral')} className={inputCls(false) + ' appearance-none cursor-pointer'}>
                    <option value="">Select an option</option>
                    {['Instagram', 'Facebook', 'Google', 'Word of Mouth', 'Wedding Wire', 'The Knot', 'Other'].map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gold text-charcoal font-sans font-medium py-5 text-sm tracking-widest uppercase hover:bg-gold-dark transition-colors duration-300 disabled:opacity-60"
                >
                  {loading ? 'Sending Request...' : 'Submit Booking Request'}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
