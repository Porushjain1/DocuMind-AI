# 🧠 DocuMind AI

**AI-Powered Document Intelligence Platform** — Upload PDFs, ask questions in natural language, and get accurate AI-generated answers with page-level citations.

Built with **React**, **Node.js**, **Python FastAPI**, **LangChain**, **Google Gemini**, and **ChromaDB**.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📄 **PDF Upload & Processing** | Upload PDFs up to 10MB. Automatically extracted, chunked, and vectorized for AI retrieval |
| 💬 **AI-Powered Chat** | Ask questions about your documents and get contextual answers powered by Gemini 2.5 Flash |
| 📌 **Citations & Sources** | Every AI response includes page numbers and source snippets so you can verify answers |
| 🔐 **JWT Authentication** | Secure signup/login with encrypted passwords and token-based sessions |
| 💾 **Chat History** | All conversations are saved to MongoDB and persist across sessions |
| 🎨 **Modern UI** | Glassmorphism design, dark mode, Framer Motion animations, responsive layout |
| 📝 **Markdown Rendering** | AI responses render headers, lists, code blocks, bold text, and inline code |
| 📋 **Copy & Regenerate** | Copy AI responses to clipboard or regenerate for a different answer |

---

## 🏗️ Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌────────────────────┐
│   React Client  │────▶│  Node.js Server  │────▶│  Python AI Service │
│   (Vite, :5173) │     │ (Express, :5001) │     │  (FastAPI, :8000)  │
└─────────────────┘     └──────────────────┘     └────────────────────┘
                              │                         │
                              ▼                         ▼
                        ┌──────────┐            ┌─────────────┐
                        │ MongoDB  │            │  ChromaDB   │
                        │  Atlas   │            │(Vector Store)│
                        └──────────┘            └─────────────┘
```

### Data Flow

```
User uploads PDF
  → Node.js saves metadata to MongoDB
  → Forwards file to Python AI Service
  → PDF extracted & chunked (LangChain + PyPDF)
  → Chunks embedded (Gemini Embedding API)
  → Vectors stored in ChromaDB

User asks a question
  → Node.js forwards query to Python AI Service
  → Query embedded → Top-5 similar chunks retrieved from ChromaDB
  → Context + question sent to Gemini 2.5 Flash LLM
  → AI generates answer with citations
  → Response saved to MongoDB → returned to client
```

---

## 🛠️ Tech Stack

### Frontend
- **React 19** with Vite 8
- **Framer Motion** — animations & transitions
- **Lucide React** — icon library
- **React Router v7** — client-side routing
- **Vanilla CSS** — custom glassmorphism design system

### Backend
- **Node.js + Express** — REST API server
- **Mongoose 9** — MongoDB ODM
- **JWT** — authentication
- **Multer** — file upload handling
- **node-fetch** — AI service communication

### AI Service
- **Python FastAPI** — async API server
- **LangChain** — RAG pipeline orchestration
- **Google Gemini 2.5 Flash** — LLM for answer generation
- **Gemini Embedding API** — text-embedding-001 model
- **ChromaDB** — vector database for similarity search
- **PyPDF** — PDF text extraction

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+
- **Python** 3.10+
- **MongoDB Atlas** account (or local MongoDB)
- **Google Gemini API Key** — [Get one free](https://aistudio.google.com/apikey)

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/DocuMind-AI.git
cd DocuMind-AI
```

### 2. Setup the Node.js Backend

```bash
cd server
npm install
```

Create `server/.env`:
```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
AI_SERVICE_URL=http://127.0.0.1:8000
```

### 3. Setup the React Frontend

```bash
cd client
npm install
```

### 4. Setup the Python AI Service

```bash
cd ai-service
python -m venv venv
source venv/bin/activate   # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Create `ai-service/.env`:
```env
GOOGLE_API_KEY="your_gemini_api_key_here"
```

### 5. Run All Services

Open 3 terminal tabs:

```bash
# Terminal 1 — Node.js Backend
cd server && npm run dev

# Terminal 2 — React Frontend
cd client && npm run dev

# Terminal 3 — Python AI Service
cd ai-service && source venv/bin/activate && uvicorn app.main:app --reload --port 8000
```

### 6. Open in Browser

Navigate to `http://localhost:5173` — sign up, upload a PDF, and start chatting!

---

## 📁 Project Structure

```
DocuMind-AI/
├── client/                     # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/Navbar.jsx
│   │   │   └── upload/FileUpload.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SignupPage.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ChatPage.jsx
│   │   │   ├── FeaturesPage.jsx
│   │   │   ├── HowItWorksPage.jsx
│   │   │   ├── PricingPage.jsx
│   │   │   └── DemoPage.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── server/                     # Node.js Backend
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── chatController.js
│   │   │   └── uploadController.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── uploadMiddleware.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Document.js
│   │   │   └── Chat.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── chatRoutes.js
│   │   │   └── uploadRoutes.js
│   │   └── server.js
│   └── package.json
│
├── ai-service/                 # Python AI Microservice
│   ├── app/
│   │   ├── api/routes.py
│   │   ├── core/
│   │   │   ├── embeddings.py
│   │   │   ├── llm.py
│   │   │   └── vector_store.py
│   │   ├── loaders/pdf_loader.py
│   │   ├── services/rag_pipeline.py
│   │   └── main.py
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create new account |
| POST | `/api/auth/login` | Login & get JWT |
| GET | `/api/auth/profile` | Get user profile |

### Documents
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/documents` | Upload & process PDF |
| GET | `/api/documents` | List user's documents |

### Chat
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/chat/:docId/message` | Send message, get AI response |
| POST | `/api/chat/:docId/stream` | Stream AI response (SSE) |
| GET | `/api/chat/history` | Get all chat sessions |
| GET | `/api/chat/document/:docId` | Get chat for a document |
| GET | `/api/chat/:chatId` | Get specific chat |
| DELETE | `/api/chat/:chatId` | Delete a chat |

### AI Service
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/upload` | Ingest PDF into vector store |
| POST | `/api/v1/chat` | RAG query with citations |
| POST | `/api/v1/chat/stream` | Streaming RAG query (SSE) |
| POST | `/api/v1/delete` | Remove document vectors |
| GET | `/health` | Health check |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ by <strong>Porush Jain</strong>
</p>
