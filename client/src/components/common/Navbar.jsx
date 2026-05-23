import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Menu, X, Moon, Sun } from 'lucide-react';

const Navbar = ({ hasBanner = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const closeMobileMenu = () => setIsOpen(false);

  return (
    <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}${hasBanner ? ' navbar--with-banner' : ''}`}>
      <div className="navbar__container">
        <div className="navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo" onClick={closeMobileMenu}>
            <div className="navbar__logo-icon">
              <BrainCircuit size={20} color="white" />
            </div>
            <span className="navbar__logo-text font-display font-bold">
              DocuMind <span className="gradient-text">AI</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="navbar__desktop-nav">
            <Link to="/features" className="navbar__link">Features</Link>
            <Link to="/how-it-works" className="navbar__link">How it Works</Link>
            <Link to="/pricing" className="navbar__link">Pricing</Link>
            <Link to="/demo" className="navbar__link">Demo</Link>
          </div>

          {/* Desktop Actions */}
          <div className="navbar__desktop-actions">
            <button onClick={toggleTheme} className="navbar__theme-btn" aria-label="Toggle theme">
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link to="/login" className="navbar__link">Sign in</Link>
            <Link to="/signup" className="btn-primary navbar__cta">Get Started Free</Link>
          </div>

          {/* Mobile Actions */}
          <div className="navbar__mobile-actions">
            <button onClick={toggleTheme} className="navbar__theme-btn" aria-label="Toggle theme">
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="navbar__hamburger" aria-label="Toggle menu">
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="navbar__mobile-menu"
          >
            <div className="navbar__mobile-menu-inner">
              <Link to="/features" className="navbar__mobile-link" onClick={closeMobileMenu}>Features</Link>
              <Link to="/how-it-works" className="navbar__mobile-link" onClick={closeMobileMenu}>How it Works</Link>
              <Link to="/pricing" className="navbar__mobile-link" onClick={closeMobileMenu}>Pricing</Link>
              <Link to="/demo" className="navbar__mobile-link" onClick={closeMobileMenu}>Demo</Link>
              <div className="navbar__mobile-divider" />
              <Link to="/login" className="navbar__mobile-link" onClick={closeMobileMenu}>Sign in</Link>
              <Link to="/signup" className="btn-primary navbar__mobile-cta" onClick={closeMobileMenu}>Get Started Free</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
