import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Check, X, ArrowRight, Sparkles, Zap,
  Crown, Building2, HelpCircle,
} from 'lucide-react';

const plans = [
  {
    name: 'Free',
    icon: Zap,
    price: '$0',
    period: 'forever',
    desc: 'Perfect for trying out DocuMind AI with basic document analysis.',
    color: 'var(--gray-600)',
    features: [
      { text: '3 documents per month', included: true },
      { text: '50 queries per day', included: true },
      { text: 'Up to 20 pages per document', included: true },
      { text: 'Basic chat interface', included: true },
      { text: 'Community support', included: true },
      { text: 'Multi-document queries', included: false },
      { text: 'Priority processing', included: false },
      { text: 'API access', included: false },
    ],
    cta: 'Get Started Free',
    popular: false,
  },
  {
    name: 'Pro',
    icon: Crown,
    price: '$19',
    period: '/month',
    desc: 'For researchers and professionals who need full document intelligence.',
    color: 'var(--primary-600)',
    features: [
      { text: 'Unlimited documents', included: true },
      { text: 'Unlimited queries', included: true },
      { text: 'Up to 500 pages per document', included: true },
      { text: 'Advanced chat with memory', included: true },
      { text: 'Priority email support', included: true },
      { text: 'Multi-document queries', included: true },
      { text: 'Priority processing', included: true },
      { text: 'API access', included: false },
    ],
    cta: 'Start 14-Day Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    icon: Building2,
    price: 'Custom',
    period: '',
    desc: 'For teams and organizations with advanced security and scale needs.',
    color: '#8b5cf6',
    features: [
      { text: 'Everything in Pro', included: true },
      { text: 'Unlimited everything', included: true },
      { text: 'No page limits', included: true },
      { text: 'SSO & SAML authentication', included: true },
      { text: 'Dedicated account manager', included: true },
      { text: 'Custom integrations', included: true },
      { text: 'SLA guarantees', included: true },
      { text: 'Full API access', included: true },
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const faqs = [
  {
    q: 'What file formats are supported?',
    a: 'Currently we support PDF files. We are actively working on adding support for DOCX, TXT, and other popular document formats.',
  },
  {
    q: 'How accurate are the AI answers?',
    a: 'DocuMind AI uses RAG (Retrieval-Augmented Generation) which grounds every answer in your actual document content. This significantly reduces hallucinations and every answer includes citations you can verify.',
  },
  {
    q: 'Is my data secure?',
    a: 'Absolutely. Your documents are encrypted in transit and at rest. We never use your data to train our models, and you can delete your documents at any time.',
  },
  {
    q: 'Can I cancel my subscription anytime?',
    a: 'Yes! You can cancel your Pro subscription at any time. You will retain access until the end of your current billing period.',
  },
  {
    q: 'What AI model powers DocuMind?',
    a: 'We use Google Gemini Pro for both text generation and embeddings, combined with ChromaDB for vector storage. This gives you state-of-the-art accuracy and speed.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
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

const PricingPage = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <div className="page-container" style={{ paddingTop: '7rem' }}>
      {/* Background blobs */}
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
            <Sparkles size={14} />
            <span>Simple Pricing</span>
          </div>
          <h1 className="font-display font-bold" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.025em', color: 'var(--text-color)' }}>
            Plans that scale <span className="gradient-text">with you</span>
          </h1>
          <p style={{ fontSize: '1.125rem', lineHeight: 1.7, color: 'var(--gray-500)', maxWidth: '36rem', margin: '0 auto 2rem' }}>
            Start free, upgrade when you need more. No hidden fees, no surprises.
          </p>

          {/* Billing Toggle */}
          <div className="pricing-toggle">
            <span className={!isAnnual ? 'pricing-toggle__active' : ''}>Monthly</span>
            <button
              className="pricing-toggle__switch"
              onClick={() => setIsAnnual(!isAnnual)}
              aria-label="Toggle billing period"
            >
              <div className={`pricing-toggle__knob ${isAnnual ? 'pricing-toggle__knob--right' : ''}`} />
            </button>
            <span className={isAnnual ? 'pricing-toggle__active' : ''}>
              Annual <span className="pricing-toggle__badge">Save 20%</span>
            </span>
          </div>
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="relative" style={{ padding: '2rem 1rem 6rem', zIndex: 1 }}>
        <motion.div
          className="pricing-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className={`pricing-card ${plan.popular ? 'pricing-card--popular' : ''}`}
            >
              {plan.popular && (
                <div className="pricing-card__badge">Most Popular</div>
              )}
              <div className="pricing-card__header">
                <div className="pricing-card__icon" style={{ color: plan.color }}>
                  <plan.icon size={24} />
                </div>
                <h3 className="pricing-card__name">{plan.name}</h3>
              </div>
              <div className="pricing-card__price">
                <span className="pricing-card__amount">
                  {plan.price === 'Custom' ? 'Custom' : (isAnnual && plan.price !== '$0' ? '$15' : plan.price)}
                </span>
                {plan.period && <span className="pricing-card__period">{plan.period}</span>}
              </div>
              <p className="pricing-card__desc">{plan.desc}</p>
              <ul className="pricing-card__features">
                {plan.features.map((f, fIdx) => (
                  <li key={fIdx} className={`pricing-card__feature ${!f.included ? 'pricing-card__feature--disabled' : ''}`}>
                    {f.included ? (
                      <Check size={16} style={{ color: '#10b981', flexShrink: 0 }} />
                    ) : (
                      <X size={16} style={{ color: 'var(--gray-300)', flexShrink: 0 }} />
                    )}
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={plan.name === 'Enterprise' ? '#' : '/signup'}
                className={`pricing-card__cta ${plan.popular ? 'pricing-card__cta--primary' : ''}`}
              >
                {plan.cta}
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FAQ Section */}
      <section className="relative" style={{ padding: '2rem 1rem 6rem', zIndex: 1 }}>
        <div style={{ maxWidth: '48rem', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '3rem' }}
          >
            <h2 className="font-display font-bold" style={{ fontSize: '2rem', marginBottom: '0.75rem', color: 'var(--text-color)' }}>
              Frequently Asked Questions
            </h2>
            <p style={{ color: 'var(--gray-500)' }}>Got questions? We've got answers.</p>
          </motion.div>

          <div className="faq-list">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className={`faq-item ${openFaq === idx ? 'faq-item--open' : ''}`}
              >
                <button
                  className="faq-item__question"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                >
                  <span>{faq.q}</span>
                  <HelpCircle size={18} style={{ flexShrink: 0, transition: 'transform 0.2s', transform: openFaq === idx ? 'rotate(180deg)' : 'none' }} />
                </button>
                {openFaq === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="faq-item__answer"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
