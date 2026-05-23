import fetch from 'node-fetch';
import Chat from '../models/Chat.js';
import Document from '../models/Document.js';

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

// @desc    Send a message and get AI response
// @route   POST /api/chat/:documentId/message
// @access  Private
export const sendMessage = async (req, res) => {
  try {
    const { documentId } = req.params;
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ message: 'Query is required' });
    }

    // Verify the document belongs to this user
    const document = await Document.findOne({ _id: documentId, user: req.user._id });
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    // Find or create chat session for this user + document
    let chat = await Chat.findOne({ user: req.user._id, document: documentId });
    if (!chat) {
      chat = await Chat.create({
        user: req.user._id,
        document: documentId,
        title: document.title,
        messages: [],
      });
    }

    // Save user message
    chat.messages.push({
      role: 'user',
      content: query,
      citations: [],
    });
    await chat.save();

    // Call Python AI service
    try {
      const aiResponse = await fetch(`${AI_SERVICE_URL}/api/v1/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: query,
          document_id: documentId,
        }),
      });

      if (!aiResponse.ok) {
        const errorText = await aiResponse.text();
        console.error('AI Chat Error:', errorText);
        throw new Error('AI Service failed to generate an answer');
      }

      const data = await aiResponse.json();

      // Save AI response
      chat.messages.push({
        role: 'assistant',
        content: data.answer,
        citations: data.citations || [],
      });
      await chat.save();

      // Return the latest messages
      res.json({
        chatId: chat._id,
        answer: data.answer,
        citations: data.citations || [],
        messageCount: chat.messages.length,
      });
    } catch (aiError) {
      console.error('AI Service Error:', aiError.message);
      
      // Save error message so user can see what happened
      chat.messages.push({
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your request. Please make sure the AI service is running and try again.',
        citations: [],
      });
      await chat.save();

      res.status(500).json({
        message: 'Failed to communicate with AI Service',
        error: aiError.message,
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Stream a message response via SSE
// @route   POST /api/chat/:documentId/stream
// @access  Private
export const streamMessage = async (req, res) => {
  try {
    const { documentId } = req.params;
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ message: 'Query is required' });
    }

    const document = await Document.findOne({ _id: documentId, user: req.user._id });
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    // Find or create chat session
    let chat = await Chat.findOne({ user: req.user._id, document: documentId });
    if (!chat) {
      chat = await Chat.create({
        user: req.user._id,
        document: documentId,
        title: document.title,
        messages: [],
      });
    }

    // Save user message
    chat.messages.push({ role: 'user', content: query, citations: [] });
    await chat.save();

    // Set SSE headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();

    try {
      const aiResponse = await fetch(`${AI_SERVICE_URL}/api/v1/chat/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, document_id: documentId }),
      });

      if (!aiResponse.ok) {
        throw new Error('AI Service streaming failed');
      }

      let fullAnswer = '';
      let citations = [];

      // Pipe the SSE stream from Python to the client
      for await (const chunk of aiResponse.body) {
        const text = chunk.toString();
        const lines = text.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.token) {
                fullAnswer += data.token;
                res.write(line + '\n');
              }
              if (data.done) {
                citations = data.citations || [];
                res.write(line + '\n');
              }
            } catch (e) {
              // Skip malformed JSON
            }
          }
        }
      }

      // Save the complete AI response to DB
      chat.messages.push({
        role: 'assistant',
        content: fullAnswer,
        citations: citations,
      });
      await chat.save();

      res.end();
    } catch (aiError) {
      console.error('Stream Error:', aiError.message);
      res.write(`data: ${JSON.stringify({ error: aiError.message, done: true })}\n\n`);
      res.end();
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all chat sessions for the current user
// @route   GET /api/chat/history
// @access  Private
export const getChatHistory = async (req, res) => {
  try {
    const chats = await Chat.find({ user: req.user._id })
      .populate('document', 'title filename')
      .select('title document createdAt updatedAt')
      .sort({ updatedAt: -1 });

    res.json(chats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a specific chat with all messages
// @route   GET /api/chat/:chatId
// @access  Private
export const getChatById = async (req, res) => {
  try {
    const chat = await Chat.findOne({ _id: req.params.chatId, user: req.user._id })
      .populate('document', 'title filename');

    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get chat for a specific document
// @route   GET /api/chat/document/:documentId
// @access  Private
export const getChatByDocument = async (req, res) => {
  try {
    const chat = await Chat.findOne({
      user: req.user._id,
      document: req.params.documentId,
    }).populate('document', 'title filename');

    if (!chat) {
      return res.json({ messages: [], chatId: null });
    }

    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a chat
// @route   DELETE /api/chat/:chatId
// @access  Private
export const deleteChat = async (req, res) => {
  try {
    const chat = await Chat.findOneAndDelete({ _id: req.params.chatId, user: req.user._id });

    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    res.json({ message: 'Chat deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
