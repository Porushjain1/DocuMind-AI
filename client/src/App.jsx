import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/Dashboard';
import ChatPage from './pages/ChatPage';
import FeaturesPage from './pages/FeaturesPage';
import HowItWorksPage from './pages/HowItWorksPage';
import PricingPage from './pages/PricingPage';
import DemoPage from './pages/DemoPage';
import Navbar from './components/common/Navbar';

// Redirect logged-in users to dashboard
const GuestOnly = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? <Navigate to="/dashboard" replace /> : children;
};

function App() {
  return (
    <div className="min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--bg-color)' }}>
      <Routes>
        <Route path="/" element={<GuestOnly><Navbar hasBanner /><LandingPage /></GuestOnly>} />
        <Route path="/features" element={<><Navbar /><FeaturesPage /></>} />
        <Route path="/how-it-works" element={<><Navbar /><HowItWorksPage /></>} />
        <Route path="/pricing" element={<><Navbar /><PricingPage /></>} />
        <Route path="/demo" element={<><Navbar /><DemoPage /></>} />
        <Route path="/login" element={<GuestOnly><Navbar /><LoginPage /></GuestOnly>} />
        <Route path="/signup" element={<GuestOnly><Navbar /><SignupPage /></GuestOnly>} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chat/:id" element={<ChatPage />} />
      </Routes>
    </div>
  );
}

export default App;
