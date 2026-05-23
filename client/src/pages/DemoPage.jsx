import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Play, Pause, SkipForward, Upload, MessageSquare,
  FileText, Search, ArrowRight, Sparkles, CheckCircle2,
  ChevronRight,
} from 'lucide-react';

const demoSteps = [
  {
    id: 'upload',
    title: 'Upload a Document',
    icon: Upload,
    duration: 4000,
    messages: [],
    action: 'Uploading "Annual_Report_2025.pdf" (142 pages)...',
    result: 'Document processed successfully! 847 chunks indexed in 3.2 seconds.',
  },
  {
    id: 'query1',
    title: 'Ask a Question',
    icon: MessageSquare,
    duration: 5000,
    userMessage: 'What was the total revenue for Q4 2025?',
    aiMessage: 'Based on the Annual Report, the total revenue for Q4 2025 was **$4.2 billion**, representing a **12.3% increase** compared to Q4 2024 ($3.74 billion). This growth was primarily driven by the cloud services division which saw a 28% YoY increase.',
    citations: [
      { page: 23, text: 'Q4 consolidated revenue reached $4.2B...' },
      { page: 45, text: 'Cloud services contributed $1.8B to Q4...' },
    ],
  },
  {
    id: 'query2',
    title: 'Follow-up Question',
    icon: Search,
    duration: 5000,
    userMessage: 'Which division had the highest growth rate?',
    aiMessage: 'The **Cloud Services division** had the highest growth rate at **28% year-over-year**, growing from $1.41B in Q4 2024 to $1.8B in Q4 2025. The second-highest growth was in AI Solutions at 22% YoY.',
    citations: [
      { page: 45, text: 'Cloud services division: 28% YoY growth...' },
      { page: 52, text: 'AI Solutions revenue grew 22%...' },
    ],
  },
  {
    id: 'summary',
    title: 'Get a Summary',
    icon: FileText,
    duration: 5000,
    userMessage: 'Summarize the key takeaways from this report',
    aiMessage: 'Here are the **key takeaways** from the 2025 Annual Report:\n\n1. **Revenue Growth**: Total annual revenue of $15.8B (+14% YoY)\n2. **Cloud Dominance**: Cloud services now represents 43% of total revenue\n3. **AI Investment**: $2.1B invested in AI R&D, a 45% increase\n4. **Market Expansion**: Entered 12 new international markets\n5. **Profitability**: Net profit margin improved to 18.2% from 16.5%',
    citations: [
      { page: 3, text: 'Executive Summary: FY2025 highlights...' },
      { page: 12, text: 'Strategic investments overview...' },
    ],
  },
];

const DemoPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showAction, setShowAction] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [showUserMsg, setShowUserMsg] = useState(false);
  const [showAiMsg, setShowAiMsg] = useState(false);
  const [showCitations, setShowCitations] = useState(false);
  const [typedText, setTypedText] = useState('');
  const timerRef = useRef(null);

  const step = demoSteps[currentStep];

  const resetStepState = () => {
    setShowAction(false);
    setShowResult(false);
    setShowUserMsg(false);
    setShowAiMsg(false);
    setShowCitations(false);
    setTypedText('');
  };

  const playStep = () => {
    resetStepState();
    setIsPlaying(true);

    if (step.id === 'upload') {
      setTimeout(() => setShowAction(true), 500);
      setTimeout(() => setShowResult(true), 2500);
      timerRef.current = setTimeout(() => {
        setIsPlaying(false);
      }, step.duration);
    } else {
      // Chat-based step
      setTimeout(() => setShowUserMsg(true), 400);
      setTimeout(() => {
        setShowAiMsg(true);
        // Typewriter effect for AI response
        const text = step.aiMessage;
        let i = 0;
        const typeInterval = setInterval(() => {
          setTypedText(text.substring(0, i));
          i += 3;
          if (i > text.length) {
            setTypedText(text);
            clearInterval(typeInterval);
            setTimeout(() => setShowCitations(true), 400);
          }
        }, 20);
      }, 1500);

      timerRef.current = setTimeout(() => {
        setIsPlaying(false);
      }, step.duration);
    }
  };

  const goToStep = (idx) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setCurrentStep(idx);
    resetStepState();
    setIsPlaying(false);
  };

  const nextStep = () => {
    if (currentStep < demoSteps.length - 1) {
      goToStep(currentStep + 1);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Render markdown-like bold text
  const renderText = (text) => {
    if (!text) return '';
    return text.split('**').map((part, i) =>
      i % 2 === 1 ? <strong key={i}>{part}</strong> : part
    );
  };

  return (
    <div className="page-container" style={{ paddingTop: '7rem' }}>
      {/* Background */}
      <div className="absolute landing-hero-blob-1 animate-blob" style={{ borderRadius: '50%', filter: 'blur(80px)', opacity: 0.4 }} />
      <div className="absolute landing-hero-blob-2 animate-blob animation-delay-2000" style={{ borderRadius: '50%', filter: 'blur(80px)', opacity: 0.4 }} />

      {/* Hero */}
      <section className="relative" style={{ padding: '4rem 1rem 3rem', textAlign: 'center', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ maxWidth: '48rem', margin: '0 auto' }}
        >
          <div className="features-badge">
            <Play size={14} />
            <span>Interactive Demo</span>
          </div>
          <h1 className="font-display font-bold" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.025em', color: 'var(--text-color)' }}>
            See DocuMind <span className="gradient-text">AI in Action</span>
          </h1>
          <p style={{ fontSize: '1.125rem', lineHeight: 1.7, color: 'var(--gray-500)', maxWidth: '36rem', margin: '0 auto' }}>
            Watch how easily you can upload a document and start getting AI-powered answers with precise citations.
          </p>
        </motion.div>
      </section>

      {/* Demo Player */}
      <section className="relative" style={{ padding: '0 1rem 4rem', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="demo-player"
        >
          {/* Step Tabs */}
          <div className="demo-player__tabs">
            {demoSteps.map((s, idx) => (
              <button
                key={s.id}
                className={`demo-player__tab ${currentStep === idx ? 'demo-player__tab--active' : ''}`}
                onClick={() => goToStep(idx)}
              >
                <s.icon size={16} />
                <span>{s.title}</span>
              </button>
            ))}
          </div>

          {/* Main Display */}
          <div className="demo-player__screen">
            {/* Mock App UI */}
            <div className="demo-app">
              {/* App Header */}
              <div className="demo-app__header">
                <div className="demo-app__dots">
                  <span style={{ backgroundColor: '#f87171' }} />
                  <span style={{ backgroundColor: '#facc15' }} />
                  <span style={{ backgroundColor: '#4ade80' }} />
                </div>
                <span className="demo-app__url">app.documind.ai</span>
                <div />
              </div>

              {/* App Body */}
              <div className="demo-app__body">
                {/* Sidebar */}
                <div className="demo-app__sidebar">
                  <div className="demo-app__sidebar-title">My Documents</div>
                  <div className={`demo-app__doc-item ${step.id !== 'upload' || showResult ? 'demo-app__doc-item--active' : ''}`}>
                    <FileText size={14} />
                    <span>Annual_Report_2025.pdf</span>
                  </div>
                  <div className="demo-app__doc-item">
                    <FileText size={14} />
                    <span>Research_Paper.pdf</span>
                  </div>
                </div>

                {/* Chat Area */}
                <div className="demo-app__chat">
                  {step.id === 'upload' ? (
                    <div className="demo-app__upload-area">
                      {!showAction && !showResult && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="demo-app__dropzone"
                        >
                          <Upload size={40} style={{ color: 'var(--gray-300)', marginBottom: '1rem' }} />
                          <p style={{ fontWeight: 500, color: 'var(--gray-600)' }}>Drop your PDF here</p>
                          <p style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>or click to browse</p>
                        </motion.div>
                      )}
                      {showAction && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="demo-app__processing"
                        >
                          <div className="demo-app__spinner" />
                          <p style={{ fontWeight: 500, color: 'var(--gray-700)' }}>{step.action}</p>
                        </motion.div>
                      )}
                      {showResult && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="demo-app__success"
                        >
                          <CheckCircle2 size={32} style={{ color: '#10b981' }} />
                          <p style={{ fontWeight: 500, color: 'var(--gray-800)' }}>{step.result}</p>
                        </motion.div>
                      )}
                    </div>
                  ) : (
                    <div className="demo-app__messages">
                      {showUserMsg && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="demo-app__msg demo-app__msg--user"
                        >
                          {step.userMessage}
                        </motion.div>
                      )}
                      {showAiMsg && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="demo-app__msg demo-app__msg--ai"
                        >
                          <div className="demo-app__msg-text" style={{ whiteSpace: 'pre-line' }}>
                            {renderText(typedText)}
                            {typedText.length < (step.aiMessage?.length || 0) && (
                              <span className="demo-app__cursor">|</span>
                            )}
                          </div>
                        </motion.div>
                      )}
                      {showCitations && step.citations && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="demo-app__citations"
                        >
                          <span className="demo-app__citations-label">Sources:</span>
                          {step.citations.map((c, i) => (
                            <div key={i} className="demo-app__citation">
                              <span className="demo-app__citation-page">p.{c.page}</span>
                              <span className="demo-app__citation-text">{c.text}</span>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  )}

                  {/* Chat Input */}
                  <div className="demo-app__input-bar">
                    <div className="demo-app__input-field">
                      Ask a question about your document...
                    </div>
                    <div className="demo-app__send-btn">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="demo-player__controls">
            <button
              className="demo-player__play-btn"
              onClick={isPlaying ? () => {} : playStep}
              disabled={isPlaying}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              <span>{isPlaying ? 'Playing...' : 'Play Step'}</span>
            </button>
            <button
              className="demo-player__next-btn"
              onClick={nextStep}
              disabled={currentStep >= demoSteps.length - 1}
            >
              <span>Next</span>
              <SkipForward size={16} />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Key highlights */}
      <section className="relative" style={{ padding: '2rem 1rem 6rem', zIndex: 1 }}>
        <div className="demo-highlights">
          {[
            { stat: '< 5s', label: 'Average processing time for a 100-page document' },
            { stat: '95%+', label: 'Answer accuracy with RAG-grounded responses' },
            { stat: '100%', label: 'Source transparency with page-level citations' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="demo-highlight-card"
            >
              <div className="demo-highlight-card__stat gradient-text">{item.stat}</div>
              <p className="demo-highlight-card__label">{item.label}</p>
            </motion.div>
          ))}
        </div>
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
            Ready to try it yourself?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', maxWidth: '30rem', margin: '0 auto 2rem' }}>
            Upload your first document and experience the power of AI-driven document intelligence.
          </p>
          <Link to="/signup" className="features-cta__btn">
            Get Started Free <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default DemoPage;
