import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BrainCircuit, Mail, Lock, User, ArrowRight } from 'lucide-react';

const SignupPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create account');
      }

      // Store token
      localStorage.setItem('token', data.token);
      localStorage.setItem('userInfo', JSON.stringify({ id: data._id, name: data.name, email: data.email }));
      
      // Redirect
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" style={{ backgroundColor: 'var(--bg-color)' }}>
      {/* Background blobs */}
      <div className="auth-bg-blob auth-blob-1 animate-blob"></div>
      <div className="auth-bg-blob auth-blob-2 animate-blob"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full relative"
        style={{ maxWidth: '28rem', zIndex: 10 }}
      >
        <div className="glass-card" style={{ padding: '2.5rem' }}>
          <div className="text-center mb-8">
            <Link to="/" className="flex items-center justify-center gap-2 mb-6" style={{ display: 'inline-flex' }}>
              <div style={{ padding: '0.5rem', backgroundColor: 'var(--primary-600)', borderRadius: '0.5rem' }}>
                <BrainCircuit style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} />
              </div>
              <span className="font-display font-bold text-xl">
                DocuMind <span className="gradient-text">AI</span>
              </span>
            </Link>
            <h2 className="font-bold text-2xl mb-2">Create an account</h2>
            <p className="text-sm text-gray-500">Start chatting with your documents today</p>
          </div>

          {error && (
            <div style={{ padding: '0.75rem', backgroundColor: '#fee2e2', color: '#b91c1c', borderRadius: '0.5rem', marginBottom: '1.25rem', fontSize: '0.875rem' }}>
              {error}
            </div>
          )}

          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} onSubmit={handleSignup}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>
                Full Name
              </label>
              <div className="relative">
                <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, paddingLeft: '0.75rem', display: 'flex', alignItems: 'center', pointerEvents: 'none' }}>
                  <User style={{ height: '1.25rem', width: '1.25rem', color: 'var(--gray-400)' }} />
                </div>
                <input
                  type="text"
                  className="auth-form-input"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>
                Email Address
              </label>
              <div className="relative">
                <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, paddingLeft: '0.75rem', display: 'flex', alignItems: 'center', pointerEvents: 'none' }}>
                  <Mail style={{ height: '1.25rem', width: '1.25rem', color: 'var(--gray-400)' }} />
                </div>
                <input
                  type="email"
                  className="auth-form-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>
                Password
              </label>
              <div className="relative">
                <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, paddingLeft: '0.75rem', display: 'flex', alignItems: 'center', pointerEvents: 'none' }}>
                  <Lock style={{ height: '1.25rem', width: '1.25rem', color: 'var(--gray-400)' }} />
                </div>
                <input
                  type="password"
                  className="auth-form-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full" style={{ marginTop: '0.5rem', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Creating Account...' : 'Create Account'}
              {!loading && <ArrowRight style={{ width: '1rem', height: '1rem', marginLeft: '0.5rem' }} />}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600" style={{ marginTop: '2rem' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ fontWeight: '500', color: 'var(--primary-600)' }}>
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SignupPage;
