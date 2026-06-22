import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await api.post('/contact', data);
      setSent(true);
      reset();
      toast.success('Message sent! I will be in touch soon.');
    } catch {
      toast.error('Something went wrong. Please email me directly.');
    } finally {
      setLoading(false);
    }
  };

  const inputCls = (err) =>
    `w-full font-sans text-charcoal bg-cream border px-5 py-4 text-sm placeholder:text-muted/60 focus:outline-none focus:border-gold transition-colors duration-300 ${
      err ? 'border-red-400' : 'border-beige'
    }`;

  return (
    <>
      <Helmet>
        <title>Contact — Taylor Ann Photography</title>
        <meta name="description" content="Get in touch with Taylor Ann Photography. Based in Illinois." />
      </Helmet>

      {/* Header */}
      <div className="bg-charcoal py-28 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="font-sans text-gold tracking-[0.3em] uppercase text-xs mb-4">Say Hello</p>
          <h1 className="font-serif text-cream text-5xl md:text-7xl">Get In Touch</h1>
        </motion.div>
      </div>

      <section className="section-padding bg-cream">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-3">Contact Info</p>
              <h2 className="font-serif text-charcoal text-4xl leading-tight mb-6">
                I Would Love to
                <span className="italic block">Hear From You</span>
              </h2>
              <div className="gold-divider mb-8" />
              <p className="font-sans text-muted leading-relaxed mb-10">
                Whether you have a question about pricing, availability, or just want to say hello —
                my inbox is always open. I aim to respond within one business day.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <Mail size={18} className="text-gold mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-sans text-xs tracking-widest uppercase text-muted mb-1">Email</p>
                    <a href="mailto:hello@taylorannphoto.com" className="font-sans text-charcoal hover:text-gold transition-colors">
                      hello@taylorannphoto.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone size={18} className="text-gold mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-sans text-xs tracking-widest uppercase text-muted mb-1">Phone / Text</p>
                    <a href="tel:+13125550100" className="font-sans text-charcoal hover:text-gold transition-colors">
                      (312) 555-0100
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin size={18} className="text-gold mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-sans text-xs tracking-widest uppercase text-muted mb-1">Based In</p>
                    <p className="font-sans text-charcoal">Chicago Metro Area, Illinois</p>
                    <p className="font-sans text-muted text-xs mt-1">Available worldwide for destination weddings</p>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div>
                <p className="font-sans text-xs tracking-widest uppercase text-muted mb-4">Follow Along</p>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 border border-beige flex items-center justify-center text-charcoal hover:border-gold hover:text-gold transition-colors duration-300"
                    aria-label="Instagram"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 border border-beige flex items-center justify-center text-charcoal hover:border-gold hover:text-gold transition-colors duration-300"
                    aria-label="Facebook"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              {sent ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-14 h-14 bg-gold rounded-full flex items-center justify-center mb-6 mx-auto">
                    <Mail size={22} className="text-charcoal" />
                  </div>
                  <h3 className="font-serif text-charcoal text-2xl mb-3">Message Sent!</h3>
                  <p className="font-sans text-muted text-sm">I will be in touch within one business day.</p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 font-sans text-xs tracking-widest uppercase text-gold border-b border-gold pb-0.5 hover:text-gold-dark"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">Name *</label>
                      <input {...register('name', { required: 'Required' })} placeholder="Your name" className={inputCls(errors.name)} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">Email *</label>
                      <input
                        {...register('email', { required: 'Required', pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' } })}
                        type="email"
                        placeholder="your@email.com"
                        className={inputCls(errors.email)}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">Subject *</label>
                    <input {...register('subject', { required: 'Required' })} placeholder="What can I help with?" className={inputCls(errors.subject)} />
                    {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                  </div>

                  <div>
                    <label className="font-sans text-xs tracking-widest uppercase text-charcoal/70 mb-2 block">Message *</label>
                    <textarea
                      {...register('message', { required: 'Required', minLength: { value: 10, message: 'Please add more detail' } })}
                      rows={6}
                      placeholder="Your message..."
                      className={inputCls(errors.message) + ' resize-none'}
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gold text-charcoal font-sans font-medium py-5 text-sm tracking-widest uppercase hover:bg-gold-dark transition-colors duration-300 disabled:opacity-60"
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
