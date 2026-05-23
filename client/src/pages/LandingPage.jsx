import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Sparkles, Play, CheckCircle2,
  Home, FileText, MessageSquare, Share2, Star, Trash2,
  Upload, Search, BookOpen, Building2, Send,
  BrainCircuit, Plus, Check, ChevronRight,
} from 'lucide-react';

const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 20 },
    },
  };

  return (
    <div className="landing">
      {/* Announcement Banner */}
      <div className="landing__banner">
        <div className="landing__banner-inner">
          <Sparkles size={14} />
          <span>Launch Offer: Get 50% off on Pro Plan for a limited time!</span>
          <Link to="/pricing" className="landing__banner-btn">
            Claim Offer <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="landing__hero">
        {/* Background decorations */}
        <div className="landing__hero-glow landing__hero-glow--left" />
        <div className="landing__hero-glow landing__hero-glow--right" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="landing__hero-content"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="landing__hero-badge">
            <Sparkles size={14} />
            <span>Your AI-Powered Knowledge Assistant</span>
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={itemVariants} className="landing__hero-title font-display">
            Chat with<br />
            <span className="landing__hero-title-gradient">
              any document
              <svg className="landing__hero-underline" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 10C50 4 150 2 298 6" stroke="url(#underline-grad)" strokeWidth="3" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="underline-grad" x1="0" y1="0" x2="300" y2="0">
                    <stop stopColor="#6875f5"/>
                    <stop offset="1" stopColor="#9333ea"/>
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span className="landing__hero-sparkle">✦</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={itemVariants} className="landing__hero-subtitle">
            Upload PDFs, research papers, and company knowledge.
            <br />
            Our AI reads, understands, and answers any question with
            <br />
            precise citations from your files.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="landing__hero-ctas">
            <Link to="/signup" className="landing__hero-btn-primary">
              Start Chatting for Free
              <ArrowRight size={18} />
            </Link>
            <Link to="/demo" className="landing__hero-btn-secondary">
              <Play size={16} fill="currentColor" />
              Watch Demo
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div variants={itemVariants} className="landing__hero-trust">
            <div className="landing__hero-trust-item">
              <CheckCircle2 size={16} />
              <span>No credit card required</span>
            </div>
            <div className="landing__hero-trust-item">
              <CheckCircle2 size={16} />
              <span>Free 14-day trial on Pro</span>
            </div>
            <div className="landing__hero-trust-item">
              <CheckCircle2 size={16} />
              <span>Cancel anytime</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* App Preview Mockup */}
      <section className="landing__preview">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="landing__preview-frame"
        >
          <div className="landing__preview-shadow" />

          {/* App Chrome */}
          <div className="landing__app">
            {/* Top Bar */}
            <div className="landing__app-topbar">
              <div className="landing__app-dots">
                <span className="landing__app-dot landing__app-dot--red" />
                <span className="landing__app-dot landing__app-dot--yellow" />
                <span className="landing__app-dot landing__app-dot--green" />
              </div>
              <div className="landing__app-urlbar">app.documind.ai</div>
              <div />
            </div>

            <div className="landing__app-body">
              {/* Sidebar */}
              <div className="landing__app-sidebar">
                <div className="landing__app-sidebar-logo">
                  <BrainCircuit size={16} color="white" style={{ backgroundColor: 'var(--primary-600)', borderRadius: 4, padding: 2 }} />
                  <span className="font-display" style={{ fontWeight: 600, fontSize: '0.8rem' }}>
                    DocuMind <span style={{ color: 'var(--primary-600)' }}>AI</span>
                  </span>
                  <span style={{ marginLeft: 'auto', fontSize: '0.7rem', color: 'var(--gray-400)' }}>⚙️</span>
                </div>

                <button className="landing__app-newchat">
                  <Plus size={14} /> New Chat
                </button>

                <nav className="landing__app-sidebar-nav">
                  <a className="landing__app-sidebar-link landing__app-sidebar-link--active">
                    <Home size={14} /> Home
                  </a>
                  <a className="landing__app-sidebar-link">
                    <FileText size={14} /> My Documents
                  </a>
                  <a className="landing__app-sidebar-link">
                    <MessageSquare size={14} /> Chats
                  </a>
                  <a className="landing__app-sidebar-link">
                    <Share2 size={14} /> Shared with me
                  </a>
                  <a className="landing__app-sidebar-link">
                    <Star size={14} /> Starred
                  </a>
                  <a className="landing__app-sidebar-link">
                    <Trash2 size={14} /> Trash
                  </a>
                </nav>

                <div className="landing__app-sidebar-recent">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--gray-500)' }}>Recent Chats</span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--primary-600)', fontWeight: 500 }}>View all</span>
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--gray-500)', padding: '0.35rem 0' }}>
                    What are the key findings...
                  </div>
                  <div style={{ fontSize: '0.6rem', color: 'var(--gray-400)' }}>Today</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="landing__app-main">
                {/* Top search bar */}
                <div className="landing__app-main-topbar">
                  <div className="landing__app-searchbox">
                    <Search size={13} style={{ color: 'var(--gray-400)' }} />
                    <span>Search anything...</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.65rem', color: 'var(--gray-400)', background: 'var(--gray-100)', padding: '0.15rem 0.35rem', borderRadius: 4 }}>⌘ K</span>
                    <span>🔔</span>
                    <div style={{ width: '1.6rem', height: '1.6rem', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-400), var(--purple-500))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: 'white', fontWeight: 700 }}>P</div>
                  </div>
                </div>

                {/* Welcome */}
                <div className="landing__app-welcome">
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                    👋 Welcome back, Priyanshu
                  </h2>
                  <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>What would you like to explore today?</p>
                </div>

                {/* Query input */}
                <div className="landing__app-query-box">
                  <div className="landing__app-query-input">
                    <span style={{ color: 'var(--gray-400)', fontSize: '0.8rem' }}>Ask anything about your documents...</span>
                  </div>
                  <div className="landing__app-query-tags">
                    {['Upload PDF', 'Research Paper', 'Company Docs', 'Book'].map((tag) => (
                      <span key={tag} className="landing__app-query-tag">
                        {tag === 'Upload PDF' && <Upload size={11} />}
                        {tag === 'Research Paper' && <BookOpen size={11} />}
                        {tag === 'Company Docs' && <Building2 size={11} />}
                        {tag === 'Book' && <FileText size={11} />}
                        {tag}
                      </span>
                    ))}
                    <div className="landing__app-send-btn">
                      <Send size={12} />
                    </div>
                  </div>
                </div>

                {/* Suggested Questions */}
                <div className="landing__app-suggested">
                  <h3 style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.75rem' }}>Suggested Questions</h3>
                  <div className="landing__app-suggested-grid">
                    {[
                      { emoji: '📝', text: 'Summarize this document' },
                      { emoji: '❓', text: 'What are the main points?' },
                      { emoji: '🔄', text: 'Compare this with another file' },
                      { emoji: '💡', text: 'Give me key insights' },
                    ].map((item, idx) => (
                      <div key={idx} className="landing__app-suggested-card">
                        <span style={{ fontSize: '1rem' }}>{item.emoji}</span>
                        <span style={{ fontSize: '0.7rem', color: 'var(--gray-600)', fontWeight: 500 }}>{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="landing__app-right-sidebar">
                {/* Storage */}
                <div className="landing__app-storage">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.8rem' }}>Storage Usage</span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--primary-600)', fontWeight: 500 }}>See all</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {/* Donut Chart */}
                    <div className="landing__app-donut">
                      <svg viewBox="0 0 36 36" width="56" height="56">
                        <path d="M18 2.0845a 15.9155 15.9155 0 0 1 0 31.831a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="var(--gray-200)" strokeWidth="3.5" />
                        <path d="M18 2.0845a 15.9155 15.9155 0 0 1 0 31.831a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="var(--primary-500)" strokeWidth="3.5" strokeDasharray="60, 100" strokeLinecap="round" />
                      </svg>
                      <span className="landing__app-donut-text">60%</span>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>6 GB <span style={{ fontWeight: 400, color: 'var(--gray-400)' }}>/ 10 GB</span></div>
                      <div className="landing__app-storage-bar">
                        <div className="landing__app-storage-fill" style={{ width: '60%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Plan */}
                <div className="landing__app-plan">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.8rem' }}>Your Plan</span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--primary-600)', fontWeight: 500 }}>Upgrade</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.5rem' }}>Free Plan</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    {['Up to 10 documents', '100 AI messages/month', 'Standard AI model'].map((f, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.65rem', color: 'var(--gray-500)' }}>
                        <Check size={11} style={{ color: '#10b981' }} />
                        {f}
                      </div>
                    ))}
                  </div>
                  <Link to="/pricing" className="landing__app-plan-upgrade">
                    Upgrade to Pro <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Trust Bar */}
      <section className="landing__trustbar">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="landing__trustbar-inner"
        >
          <p className="landing__trustbar-label">Trusted by professionals and teams worldwide</p>
          <div className="landing__trustbar-logos">
            {['Google', 'Microsoft', 'amazon', 'Notion', 'TODOIST', 'UCLA'].map((name) => (
              <span key={name} className="landing__trustbar-logo">{name}</span>
            ))}
          </div>
          <div className="landing__trustbar-rating">
            <div className="landing__trustbar-stars">★★★★★</div>
            <span className="landing__trustbar-score">4.9/5</span>
            <div className="landing__trustbar-avatars">
              {[1,2,3,4].map(i => (
                <div key={i} className="landing__trustbar-avatar" style={{ zIndex: 5-i, marginLeft: i > 1 ? '-0.35rem' : 0 }} />
              ))}
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>from 2,000+ users</span>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default LandingPage;
