import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Tv, Film, Tag, Users2, Building2, Users,
  MessageSquare, Flag, InboxIcon, Mail, CalendarDays,
  Download, Activity, Image, Search, Settings, ChevronLeft, ChevronRight
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Anime', path: '/anime', icon: Tv },
  { label: 'Episodes', path: '/episodes', icon: Film },
  { label: 'Genres', path: '/genres', icon: Tag },
  { label: 'Producers', path: '/producers', icon: Building2 },
  { label: 'Studios', path: '/studios', icon: Users2 },
  { label: 'Users', path: '/users', icon: Users },
  { label: 'Comments', path: '/comments', icon: MessageSquare },
  { label: 'Reports', path: '/reports', icon: Flag },
  { label: 'Requests', path: '/requests', icon: InboxIcon },
  { label: 'Contact', path: '/contact', icon: Mail },
  { label: 'Schedule', path: '/schedule', icon: CalendarDays },
  { label: 'Import Jobs', path: '/import-jobs', icon: Download },
  { label: 'Activity', path: '/activity', icon: Activity },
  { label: 'Media', path: '/media', icon: Image },
  { label: 'SEO', path: '/seo', icon: Search },
  { label: 'Settings', path: '/settings', icon: Settings },
];

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside className={`sidebar${collapsed ? ' collapsed' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">K</div>
        {!collapsed && <span className="logo-text">AnimeKai</span>}
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            title={collapsed ? label : undefined}
          >
            <Icon size={16} strokeWidth={1.8} />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      <button className="sidebar-collapse-btn" onClick={onToggle}>
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        {!collapsed && <span>Collapse</span>}
      </button>
    </aside>
  );
}
