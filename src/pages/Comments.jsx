import { useState } from 'react';
import { Search, Reply, EyeOff, AlertTriangle, Trash2, Send, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Badge from '../components/ui/Badge';
import './Comments.css';

const TABS = ['All', 'Visible', 'Hidden', 'Spam', 'Deleted'];

export default function Comments() {
  const { comments, setComments } = useApp();

  const [tab, setTab]         = useState('All');
  const [search, setSearch]   = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [replyText, setReplyText] = useState('');

  const counts = {
    Visible: comments.filter(c => c.status === 'Visible').length,
    Hidden:  comments.filter(c => c.status === 'Hidden').length,
    Spam:    comments.filter(c => c.status === 'Spam').length,
    Deleted: comments.filter(c => c.status === 'Deleted').length,
  };

  const filtered = comments.filter(c => {
    const matchTab = tab === 'All' || c.status === tab;
    const matchSearch = !search
      || c.text.toLowerCase().includes(search.toLowerCase())
      || c.user.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const setStatus = (id, status) =>
    setComments(prev => prev.map(c => c.id === id ? { ...c, status } : c));

  const deleteComment = id => {
    if (window.confirm('Delete this comment?'))
      setComments(prev => prev.filter(c => c.id !== id));
  };

  const postReply = () => {
    if (!replyText.trim() || !replyTo) return;
    const nextId = comments.length ? Math.max(...comments.map(c => c.id)) + 1 : 1;
    setComments(prev => [...prev, {
      id: nextId,
      user: 'Admin',
      text: replyText,
      context: replyTo.context,
      episode: replyTo.episode,
      status: 'Visible',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      replies: 0,
    }]);
    setReplyText('');
    setReplyTo(null);
  };

  return (
    <div className="comments-page">
      {/* Tabs */}
      <div className="comment-tabs">
        {TABS.map(t => (
          <button
            key={t}
            className={`comment-tab ${tab === t ? 'active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t}
            {counts[t] !== undefined && (
              <span className="tab-count">({counts[t]})</span>
            )}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="search-box-full">
        <Search size={14} className="search-ico" />
        <input
          type="text"
          placeholder="Search comment text..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="filter-search"
        />
      </div>

      {/* Table */}
      <div className="table-card">
        <div className="comments-table-header">
          <h3 className="table-heading">Comments</h3>
          <span className="total-badge">{filtered.length} total</span>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Comment</th>
              <th>Context</th>
              <th>Status</th>
              <th>Date</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <>
                <tr key={c.id}>
                  <td className="user-col">
                    <div className="comment-avatar">{c.user[0]}</div>
                    <span className="comment-username">{c.user}</span>
                  </td>
                  <td className="comment-text-col">
                    <div className="comment-text">{c.text}</div>
                    {c.replies > 0 && (
                      <div className="reply-count">{c.replies} {c.replies === 1 ? 'reply' : 'replies'}</div>
                    )}
                  </td>
                  <td className="context-col">
                    <div className="context-anime">{c.context}</div>
                    <div className="context-ep" style={{ color: 'var(--green-light)', fontSize: 11 }}>{c.episode}</div>
                  </td>
                  <td><Badge text={c.status} /></td>
                  <td className="text-muted text-sm">{c.date}</td>
                  <td>
                    <div className="action-btns">
                      <button
                        className="action-btn"
                        title="Reply"
                        onClick={() => setReplyTo(replyTo?.id === c.id ? null : c)}
                      >
                        <Reply size={13} />
                      </button>
                      <button
                        className="action-btn"
                        title={c.status === 'Hidden' ? 'Unhide' : 'Hide'}
                        onClick={() => setStatus(c.id, c.status === 'Hidden' ? 'Visible' : 'Hidden')}
                      >
                        <EyeOff size={13} />
                      </button>
                      <button
                        className="action-btn warn"
                        title="Mark Spam"
                        onClick={() => setStatus(c.id, 'Spam')}
                      >
                        <AlertTriangle size={13} />
                      </button>
                      <button
                        className="action-btn danger"
                        title="Delete"
                        onClick={() => deleteComment(c.id)}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>

                {/* Inline reply box */}
                {replyTo?.id === c.id && (
                  <tr key={`reply-${c.id}`} className="reply-row">
                    <td colSpan={6}>
                      <div className="reply-box">
                        <div className="reply-to-label">
                          <Reply size={12} /> Replying to <strong>{c.user}</strong>
                        </div>
                        <textarea
                          className="reply-textarea"
                          placeholder="Write your reply as admin..."
                          value={replyText}
                          onChange={e => setReplyText(e.target.value)}
                          rows={3}
                          autoFocus
                        />
                        <div className="reply-actions">
                          <button className="btn-ghost-sm" onClick={() => { setReplyTo(null); setReplyText(''); }}>
                            <X size={12} /> Cancel
                          </button>
                          <button className="btn-primary-sm" onClick={postReply}>
                            <Send size={12} /> Post Reply
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="empty-row">No comments found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
