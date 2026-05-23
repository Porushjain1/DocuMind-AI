import { useState, useRef } from 'react';
import { UploadCloud, File, X, CheckCircle, AlertCircle } from 'lucide-react';

const API_BASE = 'http://localhost:5001';

const FileUpload = ({ onUploadSuccess }) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  const getToken = () => localStorage.getItem('token');

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const validateFile = (selectedFile) => {
    if (selectedFile.type !== 'application/pdf') {
      setError('Only PDF files are supported at this time.');
      return false;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB.');
      return false;
    }
    setError(null);
    return true;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      if (validateFile(e.dataTransfer.files[0])) {
        setFile(e.dataTransfer.files[0]);
      }
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      if (validateFile(e.target.files[0])) {
        setFile(e.target.files[0]);
      }
    }
  };

  const removeFile = () => {
    setFile(null);
    setError(null);
    setUploadProgress('');
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleUpload = async () => {
    if (!file) return;
    
    const token = getToken();
    if (!token) {
      setError('Please log in to upload documents.');
      return;
    }

    setUploading(true);
    setError(null);
    setUploadProgress('Uploading file...');
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', file.name);

    try {
      setUploadProgress('Uploading to server...');
      
      const response = await fetch(`${API_BASE}/api/documents`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || 'Upload failed');
      }

      const data = await response.json();
      
      setUploadProgress('Processing complete!');
      
      if (onUploadSuccess) {
        onUploadSuccess({
          id: data.document._id,
          name: data.document.title,
          size: data.document.size,
          isProcessed: data.document.isProcessed,
        });
      }
      
      setTimeout(() => removeFile(), 1500);
    } catch (err) {
      console.error('Upload error:', err);
      setError(err.message || 'Failed to upload document. Make sure the server is running.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-container" style={{ width: '100%' }}>
      {!file ? (
        <div 
          className={`upload-dropzone ${dragActive ? 'active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current.click()}
          style={{
            border: `2px dashed ${dragActive ? 'var(--primary-500)' : 'var(--gray-300)'}`,
            borderRadius: '1rem',
            padding: '3rem 2rem',
            textAlign: 'center',
            backgroundColor: dragActive ? 'var(--primary-50)' : 'var(--gray-50)',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf"
            onChange={handleChange}
            style={{ display: 'none' }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '1rem', backgroundColor: 'var(--primary-100)', borderRadius: '50%', color: 'var(--primary-600)' }}>
              <UploadCloud style={{ width: '2rem', height: '2rem' }} />
            </div>
            <div>
              <p style={{ fontWeight: '600', color: 'var(--gray-900)', fontSize: '1.125rem', marginBottom: '0.25rem' }}>
                Click to upload or drag and drop
              </p>
              <p style={{ color: 'var(--gray-500)', fontSize: '0.875rem' }}>
                PDF files up to 10MB
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="upload-preview" style={{ border: '1px solid var(--gray-200)', borderRadius: '1rem', padding: '1.5rem', backgroundColor: 'var(--bg-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--primary-50)', borderRadius: '0.5rem', color: 'var(--primary-600)' }}>
                <File style={{ width: '1.5rem', height: '1.5rem' }} />
              </div>
              <div>
                <p style={{ fontWeight: '500', color: 'var(--gray-900)' }}>{file.name}</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)' }}>{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
              </div>
            </div>
            {!uploading && (
              <button onClick={removeFile} style={{ padding: '0.5rem', border: 'none', background: 'transparent', color: 'var(--gray-400)', cursor: 'pointer' }}>
                <X style={{ width: '1.25rem', height: '1.25rem' }} />
              </button>
            )}
          </div>
          
          {uploading ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--gray-600)' }}>
                <span>{uploadProgress}</span>
                <span style={{ color: 'var(--primary-600)', fontWeight: 500 }}>Processing...</span>
              </div>
              <div style={{ width: '100%', height: '0.5rem', backgroundColor: 'var(--gray-200)', borderRadius: '9999px', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    backgroundColor: 'var(--primary-600)',
                    borderRadius: '9999px',
                    transition: 'width 1s ease',
                    animation: 'upload-progress 2s ease-in-out infinite',
                    width: '80%',
                  }}
                />
              </div>
            </div>
          ) : (
            <button onClick={handleUpload} className="btn-primary" style={{ width: '100%' }}>
              Upload & Process with AI
            </button>
          )}
        </div>
      )}
      
      {error && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', fontSize: '0.875rem', marginTop: '1rem', padding: '0.75rem', backgroundColor: '#fef2f2', borderRadius: '0.5rem' }}>
          <AlertCircle size={16} />
          {error}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
