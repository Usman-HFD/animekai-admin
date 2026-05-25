import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Plus, ChevronDown, User, LogOut, Settings } from 'lucide-react';
import './Header.css';

export default function Header() {
  const [showAdmin, setShowAdmin] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div className="topbar-search">
        <Search size={14} className="search-icon" />
        <input
          type="text"
          placeholder="Search anime, episodes, users..."
          className="search-input"
        />
      </div>

      <div className="topbar-right">
        <button className="btn-primary" onClick={() => navigate('/anime/add')}>
          <Plus size={14} />
          Add Anime
        </button>

        <button className="topbar-icon-btn">
          <Bell size={16} />
        </button>

        <div className="admin-dropdown" onBlur={() => setShowAdmin(false)} tabIndex={-1}>
          <button className="admin-trigger" onClick={() => setShowAdmin(v => !v)}>
            <div className="admin-avatar">A</div>
            <span>Admin</span>
            <ChevronDown size={13} />
          </button>
          {showAdmin && (
            <div className="dropdown-menu">
              <button className="dropdown-item" onClick={() => { navigate('/settings'); setShowAdmin(false); }}>
                <Settings size={14} /> Settings
              </button>
              <div className="dropdown-divider" />
              <button className="dropdown-item danger">
                <LogOut size={14} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
