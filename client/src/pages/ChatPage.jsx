import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send, Bot, User, ArrowLeft, Info,
  Copy, Check, RefreshCw, FileText, Sparkles,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

const API_BASE = 'http://localhost:5001';

/* ── Simple Markdown Renderer ──────────────────────────── */
const renderMarkdown = (text) => {
  if (!text) return '';

  // Process line by line
  const lines = text.split('\n');
  const elements = [];
  let inCodeBlock = false;
  let codeContent = '';
  let codeLang = '';
  let listItems = [];
  let listType = null; // 'ul' or 'ol'

  const flushList = () => {
    if (listItems.length > 0) {
      const Tag = listType === 'ol' ? 'ol' : 'ul';
      elements.push(
        <Tag key={`list-${elements.length}`} className="chat-md-list">
          {listItems.map((item, i) => <li key={i}>{processInline(item)}</li>)}
        </Tag>
      );
      listItems = [];
      listType = null;
    }
  };

  const processInline = (line) => {
    // Bold
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      // Inline code
      const codeParts = part.split(/(`[^`]+`)/g);
      return codeParts.map((cp, j) => {
        if (cp.startsWith('`') && cp.endsWith('`')) {
          return <code key={`${i}-${j}`} className="chat-md-inline-code">{cp.slice(1, -1)}</code>;
        }
        return cp;
      });
    });
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Code blocks
    if (line.startsWith('```')) {
      if (inCodeBlock) {
        elements.push(
          <pre key={`code-${elements.length}`} className="chat-md-code-block">
            <div className="chat-md-code-lang">{codeLang || 'code'}</div>
            <code>{codeContent.trim()}</code>
          </pre>
        );
        codeContent = '';
        codeLang = '';
        inCodeBlock = false;
      } else {
        flushList();
        inCodeBlock = true;
        codeLang = line.slice(3).trim();
      }
      continue;
    }

    if (inCodeBlock) {
      codeContent += line + '\n';
      continue;
    }

    // Headers
    if (line.startsWith('### ')) {
      flushList();
      elements.push(<h4 key={`h-${i}`} className="chat-md-h3">{processInline(line.slice(4))}</h4>);
      continue;
    }
    if (line.startsWith('## ')) {
      flushList();
      elements.push(<h3 key={`h-${i}`} className="chat-md-h2">{processInline(line.slice(3))}</h3>);
      continue;
    }
    if (line.startsWith('# ')) {
      flushList();
      elements.push(<h2 key={`h-${i}`} className="chat-md-h1">{processInline(line.slice(2))}</h2>);
      continue;
    }

    // Unordered list
    if (/^[-*] /.test(line)) {
      if (listType === 'ol') flushList();
      listType = 'ul';
      listItems.push(line.slice(2));
      continue;
    }

    // Ordered list
    if (/^\d+\. /.test(line)) {
      if (listType === 'ul') flushList();
      listType = 'ol';
      listItems.push(line.replace(/^\d+\.\s*/, ''));
      continue;
    }

    flushList();

    // Empty line
    if (line.trim() === '') {
      continue;
    }

    // Paragraph
    elements.push(<p key={`p-${i}`} className="chat-md-p">{processInline(line)}</p>);
  }

  flushList();

  return elements;
};

/* ── Chat Page Component ───────────────────────────────── */
const ChatPage = () => {
  const { id: documentId } = useParams();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [documentTitle, setDocumentTitle] = useState('Document');
  const [copiedId, setCopiedId] = useState(null);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const getToken = () => localStorage.getItem('token');

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => { scrollToBottom(); }, [messages, scrollToBottom]);

  // Load existing chat for this document
  useEffect(() => {
    const loadChat = async () => {
      const token = getToken();
      if (!token) return;

      try {
        const res = await fetch(`${API_BASE}/api/chat/document/${documentId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        if (data.messages && data.messages.length > 0) {
          setMessages(data.messages.map((m, i) => ({
            id: m._id || i,
            role: m.role,
            content: m.content,
            citations: m.citations || [],
            timestamp: m.timestamp,
          })));
        }

        if (data.document) {
          setDocumentTitle(data.document.title || data.document.filename);
        }
      } catch (e) {
        console.error('Failed to load chat:', e);
      }

      // Also get document info
      try {
        const res = await fetch(`${API_BASE}/api/documents`, {
          headers: { Authorization: `Bearer ${getToken()}` },
        });
        const docs = await res.json();
        const doc = docs.find(d => d._id === documentId);
        if (doc) setDocumentTitle(doc.title || doc.filename);
      } catch (e) {}
    };

    loadChat();
  }, [documentId]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 160) + 'px';
    }
  }, [input]);

  const handleSend = async (e) => {
    e?.preventDefault();
    const query = input.trim();
    if (!query || isLoading || isStreaming) return;

    const token = getToken();
    if (!token) {
      setError('Please log in to chat.');
      return;
    }

    setError(null);
    const userMessage = { id: Date.now(), role: 'user', content: query, citations: [], timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/chat/${documentId}/message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to get AI response');
      }

      const data = await res.json();

      const aiMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: data.answer,
        citations: data.citations || [],
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      setError(err.message);
      const errMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: `⚠️ Error: ${err.message}. Please check that both the Node.js server and Python AI service are running.`,
        citations: [],
        timestamp: new Date(),
        isError: true,
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = async (messageIndex) => {
    // Find the last user message before this AI message
    const userMsg = messages.slice(0, messageIndex).reverse().find(m => m.role === 'user');
    if (!userMsg) return;

    // Remove messages from this index onward
    setMessages(prev => prev.slice(0, messageIndex));
    setInput(userMsg.content);

    // Wait a tick then send
    setTimeout(() => {
      setInput('');
      const fakeEvent = { preventDefault: () => {} };
      // Re-send the user message
      const query = userMsg.content;
      setIsLoading(true);

      const token = getToken();
      fetch(`${API_BASE}/api/chat/${documentId}/message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ query }),
      })
        .then(res => res.json())
        .then(data => {
          setMessages(prev => [
            ...prev,
            { id: Date.now(), role: 'user', content: query, citations: [], timestamp: new Date() },
            { id: Date.now() + 1, role: 'assistant', content: data.answer, citations: data.citations || [], timestamp: new Date() },
          ]);
        })
        .catch(err => setError(err.message))
        .finally(() => setIsLoading(false));
    }, 100);
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const suggestedPrompts = [
    '📝 Summarize this document',
    '🔑 What are the key points?',
    '📊 List all statistics and numbers',
    '💡 What are the main conclusions?',
  ];

  return (
    <div className="chat-page">
      {/* Header */}
      <header className="chat-page__header">
        <div className="chat-page__header-left">
          <Link to="/dashboard" className="chat-page__back-btn">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="chat-page__title">Chat with Document</h1>
            <p className="chat-page__doc-name">
              <FileText size={12} />
              {documentTitle}
            </p>
          </div>
        </div>
        <div className="chat-page__header-right">
          <div className="chat-page__status">
            <Sparkles size={14} />
            <span>Gemini 2.0 Flash</span>
          </div>
        </div>
      </header>

      {/* Messages */}
      <main className="chat-page__messages">
        <div className="chat-page__messages-inner">
          {/* Empty State */}
          {messages.length === 0 && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="chat-page__empty"
            >
              <div className="chat-page__empty-icon">
                <Bot size={32} />
              </div>
              <h2>Start chatting with your document</h2>
              <p>Ask any question about <strong>{documentTitle}</strong> and I'll find the answer using AI.</p>
              <div className="chat-page__prompts">
                {suggestedPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    className="chat-page__prompt-btn"
                    onClick={() => {
                      setInput(prompt.replace(/^[^\s]+\s/, ''));
                    }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Message List */}
          <AnimatePresence>
            {messages.map((msg, idx) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`chat-msg ${msg.role === 'user' ? 'chat-msg--user' : 'chat-msg--ai'}`}
              >
                {/* Avatar */}
                <div className={`chat-msg__avatar ${msg.role === 'user' ? 'chat-msg__avatar--user' : 'chat-msg__avatar--ai'}`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={18} />}
                </div>

                {/* Content */}
                <div className="chat-msg__body">
                  <div className={`chat-msg__bubble ${msg.role === 'user' ? 'chat-msg__bubble--user' : 'chat-msg__bubble--ai'} ${msg.isError ? 'chat-msg__bubble--error' : ''}`}>
                    {msg.role === 'assistant' ? (
                      <div className="chat-md">{renderMarkdown(msg.content)}</div>
                    ) : (
                      msg.content
                    )}
                  </div>

                  {/* Actions for AI messages */}
                  {msg.role === 'assistant' && !msg.isError && (
                    <div className="chat-msg__actions">
                      <button
                        className="chat-msg__action-btn"
                        onClick={() => copyToClipboard(msg.content, msg.id)}
                        title="Copy"
                      >
                        {copiedId === msg.id ? <Check size={13} /> : <Copy size={13} />}
                        <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                      </button>
                      <button
                        className="chat-msg__action-btn"
                        onClick={() => handleRegenerate(idx)}
                        title="Regenerate"
                      >
                        <RefreshCw size={13} />
                        <span>Regenerate</span>
                      </button>
                    </div>
                  )}

                  {/* Citations */}
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="chat-msg__citations">
                      <p className="chat-msg__citations-label">
                        <Info size={13} /> Sources
                      </p>
                      <div className="chat-msg__citations-list">
                        {msg.citations.map((cite, cidx) => (
                          <div key={cidx} className="chat-msg__citation">
                            <span className="chat-msg__citation-page">Page {cite.page}</span>
                            <span className="chat-msg__citation-snippet">{cite.snippet}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Loading / Typing indicator */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="chat-msg chat-msg--ai"
            >
              <div className="chat-msg__avatar chat-msg__avatar--ai">
                <Bot size={18} />
              </div>
              <div className="chat-msg__body">
                <div className="chat-msg__bubble chat-msg__bubble--ai">
                  <div className="chat-msg__typing">
                    <span /><span /><span />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input */}
      <footer className="chat-page__input-area">
        <form onSubmit={handleSend} className="chat-page__input-form">
          <div className="chat-page__input-wrapper">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
              placeholder="Ask a question about your document..."
              className="chat-page__textarea"
              rows={1}
              disabled={isLoading || isStreaming}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading || isStreaming}
              className="chat-page__send-btn"
            >
              <Send size={18} />
            </button>
          </div>
          <p className="chat-page__disclaimer">
            AI responses are based on uploaded document content. Always verify important information.
          </p>
        </form>
      </footer>
    </div>
  );
};

export default ChatPage;
