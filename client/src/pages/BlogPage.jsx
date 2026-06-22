import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import api from '../services/api';

const FALLBACK = [
  {
    _id: '1', slug: 'golden-hour-guide', title: 'The Ultimate Guide to Golden Hour Photography',
    excerpt: 'Golden hour — that magical window just after sunrise and before sunset — produces some of the most breathtaking light in photography.',
    coverImage: '/images/blog-1.jpg', category: 'Tips & Education',
    author: 'Taylor Ann', createdAt: '2024-10-15', readTime: 6,
  },
  {
    _id: '2', slug: 'how-to-pose-naturally', title: 'How to Pose Naturally and Feel Comfortable in Front of the Camera',
    excerpt: 'The number one thing I hear from clients is "I am not photogenic." Let me let you in on a little secret — nobody is naturally photogenic.',
    coverImage: '/images/blog-2.jpg', category: 'Client Tips',
    author: 'Taylor Ann', createdAt: '2024-09-20', readTime: 5,
  },
  {
    _id: '3', slug: 'illinois-wedding-venues', title: '10 Stunning Wedding Venues in Illinois You Need to Know',
    excerpt: 'Planning a wedding in Illinois? From the sweeping estates of the north shore to the rustic charm of the country, here are my favorite venues.',
    coverImage: '/images/blog-3.jpg', category: 'Weddings',
    author: 'Taylor Ann', createdAt: '2024-08-08', readTime: 8,
  },
];

export default function BlogPage() {
  const [posts, setPosts] = useState(FALLBACK);

  useEffect(() => {
    api.get('/blogs?published=true')
      .then(res => { if (res.data?.blogs?.length) setPosts(res.data.blogs); })
      .catch(() => {});
  }, []);

  return (
    <>
      <Helmet>
        <title>Journal — Taylor Ann Photography</title>
        <meta name="description" content="Photography tips, wedding inspiration, and behind-the-scenes stories from Taylor Ann Photography." />
      </Helmet>

      {/* Header */}
      <div className="bg-charcoal py-28 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="font-sans text-gold tracking-[0.3em] uppercase text-xs mb-4">Stories &amp; Inspiration</p>
          <h1 className="font-serif text-cream text-5xl md:text-7xl">The Journal</h1>
        </motion.div>
      </div>

      <section className="section-padding bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          {/* Featured post */}
          {posts[0] && (
            <motion.div
              className="grid md:grid-cols-2 gap-10 mb-20"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="overflow-hidden bg-beige aspect-[4/3] group">
                <img
                  src={posts[0].coverImage}
                  alt={posts[0].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center">
                <p className="font-sans text-gold tracking-widest uppercase text-xs mb-3">{posts[0].category}</p>
                <h2 className="font-serif text-charcoal text-3xl md:text-4xl leading-tight mb-4">{posts[0].title}</h2>
                <div className="gold-divider mb-5" />
                <p className="font-sans text-muted text-sm leading-relaxed mb-6">{posts[0].excerpt}</p>
                <div className="flex items-center gap-5 text-xs font-sans text-muted mb-8">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} />
                    {new Date(posts[0].createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} />
                    {posts[0].readTime} min read
                  </span>
                </div>
                <Link
                  to={`/blog/${posts[0].slug}`}
                  className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-charcoal border-b border-gold pb-1 hover:text-gold transition-colors"
                >
                  Read the Story <ArrowRight size={12} />
                </Link>
              </div>
            </motion.div>
          )}

          {/* Other posts */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(1).map((post, i) => (
              <motion.article
                key={post._id}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <Link to={`/blog/${post.slug}`}>
                  <div className="aspect-[4/3] overflow-hidden bg-beige mb-5">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="font-sans text-gold tracking-widest uppercase text-xs mb-2">{post.category}</p>
                  <h3 className="font-serif text-charcoal text-xl leading-snug mb-3 group-hover:text-gold-dark transition-colors">
                    {post.title}
                  </h3>
                  <p className="font-sans text-muted text-xs leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs font-sans text-muted">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} />
                      {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {post.readTime} min
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
