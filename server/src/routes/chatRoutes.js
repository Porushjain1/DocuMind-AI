import express from 'express';
import {
  sendMessage,
  streamMessage,
  getChatHistory,
  getChatById,
  getChatByDocument,
  deleteChat,
} from '../controllers/chatController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Chat history
router.get('/history', protect, getChatHistory);

// Get chat by document (for loading existing chat when opening a document)
router.get('/document/:documentId', protect, getChatByDocument);

// Get specific chat by ID
router.get('/:chatId', protect, getChatById);

// Send message (non-streaming)
router.post('/:documentId/message', protect, sendMessage);

// Send message (streaming SSE)
router.post('/:documentId/stream', protect, streamMessage);

// Delete chat
router.delete('/:chatId', protect, deleteChat);

export default router;
