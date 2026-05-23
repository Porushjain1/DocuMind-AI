import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Search, Zap, Shield, FileText, BrainCircuit,
  MessageSquare, BarChart3, Globe, Lock, Layers,
  ArrowRight, Sparkles, CheckCircle2,
} from 'lucide-react';

const features = [
  {
    icon: Search,
    title: 'Semantic Search',
    desc: 'Find answers based on meaning, not just exact keyword matches. Our AI uses advanced vector embeddings to truly understand your questions.',
    color: 'var(--primary-600)',
    bg: 'var(--primary-100)',
  },
  {
    icon: Zap,
    title: 'Instant Processing',
    desc: 'Upload 100+ page PDFs and start chatting in seconds. Our highly optimized indexing pipeline processes documents at lightning speed.',
    color: '#f59e0b',
    bg: '#fef3c7',
  },
  {
    icon: Shield,
    title: 'Private & Secure',
    desc: 'Your documents are encrypted at rest and in transit. They are never used to train public AI models. Complete data privacy guaranteed.',
    color: '#10b981',
    bg: '#d1fae5',
  },
  {
    icon: FileText,
    title: 'Auto Citations',
    desc: 'Every answer includes direct page references and citations from your original uploaded files, so you can always verify the source.',
    color: '#8b5cf6',
    bg: '#ede9fe',
  },
  {
    icon: MessageSquare,
    title: 'Conversational AI',
    desc: 'Chat naturally with your documents. Ask follow-up questions, request summaries, or dive deep into specific topics seamlessly.',
    color: '#ec4899',
    bg: '#fce7f3',
  },
  {
    icon: BrainCircuit,
    title: 'Multi-Document Intelligence',
    desc: 'Upload multiple documents and query across all of them simultaneously. Our AI cross-references information for comprehensive answers.',
    color: '#06b6d4',
    bg: '#cffafe',
  },
  {
    icon: BarChart3,
    title: 'Smart Summaries',
    desc: 'Get concise summaries of entire documents or specific sections. Perfect for quickly understanding key takeaways from lengthy reports.',
    color: '#f97316',
    bg: '#ffedd5',
  },
  {
    icon: Globe,
    title: 'Multi-Language Support',
    desc: 'Upload documents in multiple languages and ask questions in your preferred language. Our AI handles cross-language understanding.',
    color: '#14b8a6',
    bg: '#ccfbf1',
  },
  {
    icon: Layers,
    title: 'Version History',
    desc: 'Keep track of all your conversations and uploaded documents. Re-visit past chats and pick up right where you left off.',
    color: '#6366f1',
    bg: '#e0e7ff',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 20 },
  },
};

const FeaturesPage = () => {
  return (
    <div className="page-container" style={{ paddingTop: '7rem' }}>
      {/* Background blobs */}
      <div className="absolute landing-hero-blob-1 animate-blob" style={{ borderRadius: '50%', filter: 'blur(80px)', opacity: 0.5 }} />
      <div className="absolute landing-hero-blob-2 animate-blob animation-delay-2000" style={{ borderRadius: '50%', filter: 'blur(80px)', opacity: 0.5 }} />

      {/* Hero */}
      <section className="relative" style={{ padding: '4rem 1rem 5rem', textAlign: 'center', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ maxWidth: '48rem', margin: '0 auto' }}
        >
          <div className="features-badge">
            <Sparkles size={14} />
            <span>Powerful Capabilities</span>
          </div>
          <h1 className="font-display font-bold" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.025em', color: 'var(--text-color)' }}>
            Everything you need to <br />
            <span className="gradient-text">unlock your documents</span>
          </h1>
          <p style={{ fontSize: '1.125rem', lineHeight: 1.7, color: 'var(--gray-500)', maxWidth: '36rem', margin: '0 auto' }}>
            DocuMind AI combines cutting-edge retrieval-augmented generation with an intuitive interface to transform how you interact with your knowledge.
          </p>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="relative" style={{ padding: '0 1rem 6rem', zIndex: 1 }}>
        <motion.div
          className="features-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -6, boxShadow: '0 20px 40px -12px rgba(0,0,0,0.12)' }}
              className="features-card"
            >
              <div className="features-card__icon" style={{ backgroundColor: feature.bg, color: feature.color }}>
                <feature.icon size={22} />
              </div>
              <h3 className="features-card__title">{feature.title}</h3>
              <p className="features-card__desc">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <section className="relative" style={{ padding: '4rem 1rem 6rem', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="features-cta"
        >
          <h2 className="font-display font-bold" style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'white' }}>
            Ready to supercharge your workflow?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', maxWidth: '30rem', margin: '0 auto 2rem' }}>
            Join thousands of researchers and professionals who are already saving hours every week.
          </p>
          <Link to="/signup" className="features-cta__btn">
            Get Started Free <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default FeaturesPage;
