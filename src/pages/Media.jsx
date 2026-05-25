import { useState, useRef } from 'react';
import { Upload, Link, Image as ImageIcon, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Media.css';

export default function Media() {
  const { mediaFiles, setMediaFiles } = useApp();
  const [activeTab, setActiveTab] = useState('upload');
  const [urlInput, setUrlInput]   = useState('');
  const [hovered, setHovered]     = useState(null);
  const fileRef = useRef();

  const nextId = () => mediaFiles.length ? Math.max(...mediaFiles.map(f => f.id)) + 1 : 1;

  const handleFileChange = e => {
    const files = Array.from(e.target.files);
    const newFiles = files.map(f => ({
      id: nextId(),
      name: f.name,
      size: formatSize(f.size),
      dimensions: '—',
      url: URL.createObjectURL(f),
      isBlob: true,
    }));
    setMediaFiles(prev => [...prev, ...newFiles]);
    e.target.value = '';
  };

  const handleUrlImport = () => {
    if (!urlInput.trim()) return;
    const name = urlInput.split('/').pop() || 'image.jpg';
    setMediaFiles(prev => [...prev, {
      id: nextId(),
      name,
      size: '—',
      dimensions: '—',
      url: urlInput,
      isBlob: false,
    }]);
    setUrlInput('');
  };

  const handleDelete = id => {
    if (window.confirm('Remove this file?'))
      setMediaFiles(prev => prev.filter(f => f.id !== id));
  };

  const formatSize = bytes => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="media-page">
      <div className="media-header">
        <div>
          <h2 className="page-title">Media Library</h2>
          <p className="media-count">{mediaFiles.length} files total</p>
        </div>
        <button className="btn-primary" onClick={() => fileRef.current?.click()}>
          <Upload size={14} /> Upload
        </button>
        <input ref={fileRef} type="file" accept="image/*" multiple style={{ display: 'none' }} onChange={handleFileChange} />
      </div>

      {/* Upload area */}
      <div className="upload-section">
        <div className="upload-tabs">
          <button className={`upload-tab ${activeTab === 'upload' ? 'active' : ''}`} onClick={() => setActiveTab('upload')}>
            Upload File
          </button>
          <button className={`upload-tab ${activeTab === 'url' ? 'active' : ''}`} onClick={() => setActiveTab('url')}>
            From URL
          </button>
        </div>

        {activeTab === 'upload' ? (
          <div
            className="drop-zone"
            onClick={() => fileRef.current?.click()}
            onDragOver={e => e.preventDefault()}
            onDrop={e => {
              e.preventDefault();
              const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
              const newFiles = files.map(f => ({
                id: nextId(),
                name: f.name,
                size: formatSize(f.size),
                dimensions: '—',
                url: URL.createObjectURL(f),
                isBlob: true,
              }));
              setMediaFiles(prev => [...prev, ...newFiles]);
            }}
          >
            <ImageIcon size={28} style={{ color: 'var(--text-muted)' }} />
            <span className="drop-text">Drop image here or click to browse</span>
            <span className="drop-hint">JPEG, PNG, GIF, WebP, BMP · max 10 MB</span>
          </div>
        ) : (
          <div className="url-import-row">
            <input
              type="url"
              placeholder="https://example.com/image.jpg"
              value={urlInput}
              onChange={e => setUrlInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleUrlImport()}
              className="url-input"
            />
            <button className="import-btn" onClick={handleUrlImport}>
              <Link size={13} /> Import
            </button>
          </div>
        )}
      </div>

      {/* Grid */}
      <div className="media-grid">
        {mediaFiles.map(f => (
          <div
            key={f.id}
            className={`media-item ${hovered === f.id ? 'hovered' : ''}`}
            onMouseEnter={() => setHovered(f.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="media-thumb">
              {f.url ? (
                <img src={f.url} alt={f.name} onError={e => { e.target.style.display = 'none'; }} />
              ) : (
                <ImageIcon size={24} style={{ color: 'var(--text-muted)' }} />
              )}
              {hovered === f.id && (
                <div className="media-overlay">
                  <button className="media-delete-btn" onClick={() => handleDelete(f.id)}>
                    <Trash2 size={14} />
                  </button>
                </div>
              )}
            </div>
            <div className="media-info">
              <div className="media-name" title={f.name}>{f.name}</div>
              <div className="media-meta">{f.size}</div>
              <div className="media-meta">{f.dimensions}</div>
            </div>
          </div>
        ))}
        {mediaFiles.length === 0 && (
          <div className="media-empty">No files in library.</div>
        )}
      </div>
    </div>
  );
}
