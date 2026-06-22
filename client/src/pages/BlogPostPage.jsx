import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import api from '../services/api';

export default function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/blogs/${slug}`)
      .then(res => setPost(res.data?.blog || null))
      .catch(() => setPost(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center gap-4 text-center px-6">
        <h1 className="font-serif text-charcoal text-4xl">Post Not Found</h1>
        <p className="font-sans text-muted">This blog post may have been moved or removed.</p>
        <Link to="/blog" className="font-sans text-sm tracking-widest uppercase text-gold border-b border-gold">
          Back to Journal
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} — Taylor Ann Photography</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      {/* Hero */}
      <div className="relative h-[55vh] bg-charcoal overflow-hidden">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="font-sans text-gold tracking-widest uppercase text-xs mb-4">{post.category}</p>
            <h1 className="font-serif text-cream text-3xl md:text-5xl max-w-3xl leading-tight">{post.title}</h1>
            <div className="flex items-center justify-center gap-6 mt-5 text-xs font-sans text-cream/60">
              <span className="flex items-center gap-1.5">
                <Calendar size={12} />
                {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={12} />
                {post.readTime} min read
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Article */}
      <section className="section-padding bg-cream">
        <div className="max-w-3xl mx-auto px-6">
          <Link to="/blog" className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-muted hover:text-gold transition-colors mb-12">
            <ArrowLeft size={14} /> Back to Journal
          </Link>

          <motion.div
            className="prose prose-stone max-w-none font-sans text-muted leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Author */}
          <div className="mt-16 pt-10 border-t border-beige flex items-center gap-5">
            <div className="w-14 h-14 rounded-full overflow-hidden bg-beige shrink-0">
              <img src="/images/taylor-portrait.jpg" alt="Taylor Ann" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="font-sans text-xs tracking-widest uppercase text-muted mb-1">Written by</p>
              <p className="font-serif text-charcoal text-lg">{post.author || 'Taylor Ann'}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
