import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Upload, Search, MessageSquare, ArrowRight,
  Sparkles, FileUp, Cpu, BookOpen,
} from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: FileUp,
    title: 'Upload Your Documents',
    desc: 'Drag and drop your PDFs, research papers, reports, or any text-heavy documents. We support files up to 50MB with hundreds of pages.',
    details: [
      'PDF, DOCX, and TXT formats supported',
      'Batch upload multiple files at once',
      'Drag & drop or click to browse',
      'Automatic format detection',
    ],
    color: 'var(--primary-600)',
    bg: 'var(--primary-100)',
    gradient: 'linear-gradient(135deg, var(--primary-500), var(--primary-700))',
  },
  {
    number: '02',
    icon: Cpu,
    title: 'AI Processes & Indexes',
    desc: 'Our RAG pipeline automatically chunks your document, generates semantic embeddings, and stores them in a vector database for instant retrieval.',
    details: [
      'Smart text chunking with overlap',
      'Google Gemini embedding model',
      'ChromaDB vector storage',
      'Processing takes just seconds',
    ],
    color: '#8b5cf6',
    bg: '#ede9fe',
    gradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
  },
  {
    number: '03',
    icon: MessageSquare,
    title: 'Chat & Get Answers',
    desc: 'Ask any question in natural language. The AI retrieves the most relevant sections from your document and generates accurate, context-aware answers.',
    details: [
      'Natural language queries',
      'Context-aware responses',
      'Follow-up question support',
      'Conversation memory',
    ],
    color: '#ec4899',
    bg: '#fce7f3',
    gradient: 'linear-gradient(135deg, #ec4899, #be185d)',
  },
  {
    number: '04',
    icon: BookOpen,
    title: 'Verify with Citations',
    desc: 'Every answer comes with precise page references and source snippets, so you can always trace back to the original content and verify accuracy.',
    details: [
      'Page-level citations',
      'Source snippet previews',
      'Click-to-jump to source',
      'Export conversation & sources',
    ],
    color: '#10b981',
    bg: '#d1fae5',
    gradient: 'linear-gradient(135deg, #10b981, #047857)',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 60, damping: 20 },
  },
};

const HowItWorksPage = () => {
  return (
    <div className="page-container" style={{ paddingTop: '7rem' }}>
      {/* Background blobs */}
      <div className="absolute landing-hero-blob-1 animate-blob" style={{ borderRadius: '50%', filter: 'blur(80px)', opacity: 0.4 }} />
      <div className="absolute landing-hero-blob-2 animate-blob animation-delay-2000" style={{ borderRadius: '50%', filter: 'blur(80px)', opacity: 0.4 }} />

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
            <span>Simple & Powerful</span>
          </div>
          <h1 className="font-display font-bold" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.025em', color: 'var(--text-color)' }}>
            How DocuMind <span className="gradient-text">AI Works</span>
          </h1>
          <p style={{ fontSize: '1.125rem', lineHeight: 1.7, color: 'var(--gray-500)', maxWidth: '36rem', margin: '0 auto' }}>
            From upload to insight in four simple steps. Our RAG-powered pipeline does the heavy lifting so you can focus on what matters.
          </p>
        </motion.div>
      </section>

      {/* Steps */}
      <section className="relative" style={{ padding: '0 1rem 6rem', zIndex: 1 }}>
        <motion.div
          className="hiw-steps"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className={`hiw-step ${idx % 2 !== 0 ? 'hiw-step--reverse' : ''}`}
            >
              {/* Number + Visual */}
              <div className="hiw-step__visual">
                <div className="hiw-step__number" style={{ background: step.gradient }}>
                  {step.number}
                </div>
                <div className="hiw-step__icon-ring" style={{ borderColor: step.bg }}>
                  <div className="hiw-step__icon-circle" style={{ backgroundColor: step.bg, color: step.color }}>
                    <step.icon size={32} />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="hiw-step__content">
                <h3 className="font-display font-bold" style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: 'var(--text-color)' }}>
                  {step.title}
                </h3>
                <p style={{ color: 'var(--gray-500)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                  {step.desc}
                </p>
                <ul className="hiw-step__details">
                  {step.details.map((detail, dIdx) => (
                    <li key={dIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gray-600)', fontSize: '0.875rem' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: step.color, flexShrink: 0 }} />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Diagram Section */}
      <section className="relative" style={{ padding: '2rem 1rem 6rem', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="hiw-pipeline"
        >
          <h3 className="font-display font-bold" style={{ fontSize: '1.25rem', marginBottom: '2rem', textAlign: 'center', color: 'var(--text-color)' }}>
            The RAG Pipeline
          </h3>
          <div className="hiw-pipeline__flow">
            {[
              { icon: Upload, label: 'Upload', sub: 'PDF / DOCX' },
              { icon: Cpu, label: 'Chunk', sub: 'Smart splitting' },
              { icon: Search, label: 'Embed', sub: 'Vector DB' },
              { icon: MessageSquare, label: 'Query', sub: 'Natural language' },
              { icon: BookOpen, label: 'Answer', sub: 'With citations' },
            ].map((item, idx) => (
              <div key={idx} className="hiw-pipeline__item">
                <div className="hiw-pipeline__icon-box">
                  <item.icon size={20} />
                </div>
                <span className="hiw-pipeline__label">{item.label}</span>
                <span className="hiw-pipeline__sub">{item.sub}</span>
                {idx < 4 && <div className="hiw-pipeline__arrow">→</div>}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="relative" style={{ padding: '0 1rem 6rem', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="features-cta"
        >
          <h2 className="font-display font-bold" style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'white' }}>
            See it in action
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', maxWidth: '30rem', margin: '0 auto 2rem' }}>
            Upload your first document and experience the power of AI-driven knowledge extraction.
          </p>
          <Link to="/signup" className="features-cta__btn">
            Try It Free <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default HowItWorksPage;
