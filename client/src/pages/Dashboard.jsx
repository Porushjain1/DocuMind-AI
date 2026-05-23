import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit, FileText, Upload, Settings, LogOut,
  MessageSquare, Search, Trash2, Home, Share2, Star,
  Plus, Send, BookOpen, Building2, ArrowRight, Check,
  Bell,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import FileUpload from '../components/upload/FileUpload';

const API_BASE = 'http://localhost:5001';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [queryText, setQueryText] = useState('');
  const [userName, setUserName] = useState('User');
  const [documents, setDocuments] = useState([]);
  const [recentChats, setRecentChats] = useState([]);
  const [loadingDocs, setLoadingDocs] = useState(true);
  const navigate = useNavigate();

  const getToken = () => localStorage.getItem('token');

  // Redirect if not logged in
  useEffect(() => {
    const token = getToken();
    if (!token) {
      navigate('/login');
      return;
    }
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      try {
        const parsed = JSON.parse(userInfo);
        setUserName(parsed.name || 'User');
      } catch (e) {}
    }
  }, [navigate]);

  // Fetch real documents from API
  useEffect(() => {
    const fetchDocuments = async () => {
      const token = getToken();
      if (!token) return;
      try {
        const res = await fetch(`${API_BASE}/api/documents`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setDocuments(data.map(doc => ({
            id: doc._id,
            name: doc.title || doc.filename,
            date: new Date(doc.createdAt).toLocaleDateString(),
            size: `${(doc.size / (1024 * 1024)).toFixed(2)} MB`,
            status: doc.isProcessed ? 'ready' : 'processing',
          })));
        }
      } catch (e) {
        console.error('Failed to fetch documents:', e);
      } finally {
        setLoadingDocs(false);
      }
    };
    fetchDocuments();
  }, []);

  // Fetch recent chats
  useEffect(() => {
    const fetchChats = async () => {
      const token = getToken();
      if (!token) return;
      try {
        const res = await fetch(`${API_BASE}/api/chat/history`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setRecentChats(data.slice(0, 5));
        }
      } catch (e) {}
    };
    fetchChats();
  }, []);

  const handleUploadSuccess = (fileData) => {
    const newDoc = {
      id: fileData.id,
      name: fileData.name,
      date: 'Just now',
      size: `${(fileData.size / (1024 * 1024)).toFixed(2)} MB`,
      status: fileData.isProcessed ? 'ready' : 'processing',
    };
    setDocuments(prev => [newDoc, ...prev]);
    setActiveTab('documents');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    navigate('/');
  };

  const handleQuickAction = (tag) => {
    if (tag === 'Upload PDF') {
      setActiveTab('upload');
    }
  };

  const totalSize = documents.reduce((acc, d) => acc + parseFloat(d.size), 0);
  const storageTotal = 10;
  const storagePercent = Math.min((totalSize / storageTotal) * 100, 100);

  return (
    <div className="dash">
      {/* Sidebar */}
      <aside className={`dash__sidebar ${!sidebarOpen ? 'dash__sidebar--collapsed' : ''}`}>
        {/* Logo */}
        <div className="dash__sidebar-header">
          <Link to="/" className="dash__sidebar-logo">
            <div className="dash__sidebar-logo-icon">
              <BrainCircuit size={16} color="white" />
            </div>
            <span className="font-display" style={{ fontWeight: 700, fontSize: '0.9rem' }}>
              DocuMind <span style={{ color: 'var(--primary-600)' }}>AI</span>
            </span>
          </Link>
          <button className="dash__sidebar-settings" aria-label="Settings">
            <Settings size={16} />
          </button>
        </div>

        {/* New Chat */}
        <button className="dash__newchat" onClick={() => setActiveTab('upload')}>
          <Plus size={15} /> New Chat
        </button>

        {/* Navigation */}
        <nav className="dash__sidebar-nav">
          {[
            { id: 'home', icon: Home, label: 'Home' },
            { id: 'documents', icon: FileText, label: 'My Documents' },
            { id: 'chats', icon: MessageSquare, label: 'Chats' },
            { id: 'shared', icon: Share2, label: 'Shared with me' },
            { id: 'starred', icon: Star, label: 'Starred' },
            { id: 'trash', icon: Trash2, label: 'Trash' },
          ].map((item) => (
            <button
              key={item.id}
              className={`dash__sidebar-link ${activeTab === item.id ? 'dash__sidebar-link--active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <item.icon size={16} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Recent Chats */}
        <div className="dash__sidebar-recent">
          <div className="dash__sidebar-recent-header">
            <span>Recent Chats</span>
            <button className="dash__sidebar-recent-viewall" onClick={() => setActiveTab('chats')}>View all</button>
          </div>
          {recentChats.length > 0 ? recentChats.slice(0, 3).map((chat) => (
            <Link
              key={chat._id}
              to={`/chat/${chat.document?._id || chat.document}`}
              className="dash__sidebar-recent-item"
            >
              <span className="dash__sidebar-recent-name">{chat.title}</span>
              <span className="dash__sidebar-recent-time">{new Date(chat.updatedAt).toLocaleDateString()}</span>
            </Link>
          )) : (
            <p style={{ fontSize: '0.72rem', color: 'var(--gray-400)', padding: '0.4rem 0.5rem' }}>No chats yet</p>
          )}
        </div>

        {/* Logout */}
        <div className="dash__sidebar-footer">
          <button className="dash__sidebar-link" onClick={handleLogout}>
            <LogOut size={16} />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <main className="dash__main">
        {/* Top Bar */}
        <header className="dash__topbar">
          <div className="dash__searchbox">
            <Search size={15} style={{ color: 'var(--gray-400)' }} />
            <input
              type="text"
              placeholder="Search anything..."
              className="dash__searchbox-input"
            />
            <span className="dash__searchbox-shortcut">⌘ K</span>
          </div>
          <div className="dash__topbar-actions">
            <button className="dash__topbar-icon-btn" aria-label="Notifications">
              <Bell size={18} />
            </button>
            <div className="dash__topbar-avatar">
              {userName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="dash__content">
          {/* HOME TAB */}
          {activeTab === 'home' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="dash__home">
              <div className="dash__home-main">
                {/* Welcome */}
                <div className="dash__welcome">
                  <h1 className="dash__welcome-title">👋 Welcome back, {userName}</h1>
                  <p className="dash__welcome-sub">What would you like to explore today?</p>
                </div>

                {/* Query Box */}
                <div className="dash__querybox">
                  <div className="dash__querybox-input-row">
                    <input
                      type="text"
                      placeholder="Ask anything about your documents..."
                      className="dash__querybox-input"
                      value={queryText}
                      onChange={(e) => setQueryText(e.target.value)}
                    />
                  </div>
                  <div className="dash__querybox-tags">
                    {[
                      { icon: Upload, label: 'Upload PDF' },
                      { icon: BookOpen, label: 'Research Paper' },
                      { icon: Building2, label: 'Company Docs' },
                      { icon: FileText, label: 'Book' },
                    ].map((tag) => (
                      <button
                        key={tag.label}
                        className="dash__querybox-tag"
                        onClick={() => handleQuickAction(tag.label)}
                      >
                        <tag.icon size={12} />
                        {tag.label}
                      </button>
                    ))}
                    <button className="dash__querybox-send">
                      <Send size={14} />
                    </button>
                  </div>
                </div>

                {/* Suggested Questions */}
                <div className="dash__suggested">
                  <h3 className="dash__suggested-title">Suggested Questions</h3>
                  <div className="dash__suggested-grid">
                    {[
                      { emoji: '📝', text: 'Summarize this document' },
                      { emoji: '❓', text: 'What are the main points?' },
                      { emoji: '🔄', text: 'Compare this with another file' },
                      { emoji: '💡', text: 'Give me key insights' },
                    ].map((item, idx) => (
                      <button key={idx} className="dash__suggested-card">
                        <span className="dash__suggested-emoji">{item.emoji}</span>
                        <span className="dash__suggested-text">{item.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Panel */}
              <div className="dash__home-right">
                {/* Storage */}
                <div className="dash__widget">
                  <div className="dash__widget-header">
                    <span className="dash__widget-title">Storage Usage</span>
                    <button className="dash__widget-link">See all</button>
                  </div>
                  <div className="dash__storage-visual">
                    <div className="dash__donut">
                      <svg viewBox="0 0 36 36" width="60" height="60">
                        <path d="M18 2.0845a 15.9155 15.9155 0 0 1 0 31.831a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="var(--gray-200)" strokeWidth="3.5" />
                        <path d="M18 2.0845a 15.9155 15.9155 0 0 1 0 31.831a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="var(--primary-500)" strokeWidth="3.5" strokeDasharray={`${storagePercent}, 100`} strokeLinecap="round" />
                      </svg>
                      <span className="dash__donut-text">{Math.round(storagePercent)}%</span>
                      <span className="dash__donut-label">Used</span>
                    </div>
                    <div>
                      <div className="dash__storage-amount">
                        {totalSize.toFixed(1)} MB <span>/ {storageTotal * 1024} MB</span>
                      </div>
                      <div className="dash__storage-bar">
                        <div className="dash__storage-fill" style={{ width: `${storagePercent}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Plan */}
                <div className="dash__widget">
                  <div className="dash__widget-header">
                    <span className="dash__widget-title">Your Plan</span>
                    <Link to="/pricing" className="dash__widget-link">Upgrade</Link>
                  </div>
                  <div className="dash__plan-name">Free Plan</div>
                  <div className="dash__plan-features">
                    {['Up to 10 documents', '100 AI messages/month', 'Standard AI model'].map((f, i) => (
                      <div key={i} className="dash__plan-feature">
                        <Check size={13} style={{ color: '#10b981' }} />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/pricing" className="dash__plan-upgrade">
                    Upgrade to Pro <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}

          {/* DOCUMENTS TAB */}
          {activeTab === 'documents' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="dash__section-header">
                <h2 className="dash__section-title">My Documents</h2>
                <button onClick={() => setActiveTab('upload')} className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                  <Upload size={16} style={{ marginRight: '0.4rem' }} /> Upload
                </button>
              </div>

              <div className="dash__doc-list">
                {documents.map((doc) => (
                  <div key={doc.id} className="dash__doc-item">
                    <div className="dash__doc-info">
                      <div className="dash__doc-icon">
                        <FileText size={18} />
                      </div>
                      <div>
                        <div className="dash__doc-name">{doc.name}</div>
                        <div className="dash__doc-meta">{doc.date} · {doc.size}</div>
                      </div>
                    </div>
                    <div className="dash__doc-actions">
                      <Link to={`/chat/${doc.id}`} className="dash__doc-chat-btn">
                        <MessageSquare size={14} /> Chat
                      </Link>
                      <button className="dash__doc-delete-btn" aria-label="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* UPLOAD TAB */}
          {activeTab === 'upload' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: '36rem', margin: '0 auto' }}>
              <h2 className="dash__section-title" style={{ marginBottom: '0.5rem' }}>Upload a new document</h2>
              <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                Our AI will process your document and prepare it for instant chat and analysis.
              </p>
              <FileUpload onUploadSuccess={handleUploadSuccess} />
            </motion.div>
          )}

          {/* PLACEHOLDER TABS */}
          {['chats', 'shared', 'starred', 'trash'].includes(activeTab) && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                {activeTab === 'chats' ? '💬' : activeTab === 'shared' ? '🤝' : activeTab === 'starred' ? '⭐' : '🗑️'}
              </div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-color)' }}>
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </h2>
              <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem' }}>
                This section will be available soon.
              </p>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
