import Document from '../models/Document.js';
import fs from 'fs';
import FormData from 'form-data';
import fetch from 'node-fetch';

// @desc    Upload a document
// @route   POST /api/documents/upload
// @access  Private
export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // 1. Save document metadata to MongoDB
    const document = await Document.create({
      user: req.user._id,
      title: req.body.title || req.file.originalname,
      filename: req.file.filename,
      fileType: req.file.mimetype,
      fileUrl: `/uploads/${req.file.filename}`,
      size: req.file.size,
      isProcessed: false,
    });

    // 2. Forward the file to the Python AI Service for RAG Ingestion
    const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

    const formData = new FormData();
    formData.append('document_id', document._id.toString());
    formData.append('file', fs.createReadStream(req.file.path), req.file.originalname);

    try {
      const aiResponse = await fetch(`${aiServiceUrl}/api/v1/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!aiResponse.ok) {
        console.error('AI Service Error:', await aiResponse.text());
        throw new Error('AI Service failed to process the document');
      }

      document.isProcessed = true;
      await document.save();

      res.status(201).json({
        message: 'Document uploaded and processed successfully',
        document,
      });
    } catch (aiError) {
      console.error(aiError);
      res.status(500).json({
        message: 'Document saved locally but AI ingestion failed',
        error: aiError.message,
        document,
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user documents
// @route   GET /api/documents
// @access  Private
export const getDocuments = async (req, res) => {
  try {
    const documents = await Document.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
