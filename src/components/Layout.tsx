import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  CheckSquare, 
  User, 
  Bell,
  LogOut 
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const unreadCount = useQuery(
    api.notifications.getUnreadCount,
    user ? { userId: user._id } : 'skip'
  );

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1 className="logo">TaskFlow</h1>
        </div>
        <nav className="sidebar-nav">
          <Link 
            to="/dashboard" 
            className={`nav-item ${isActive('/dashboard') ? 'active' : ''}`}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>
          <Link 
            to="/projects" 
            className={`nav-item ${isActive('/projects') ? 'active' : ''}`}
          >
            <FolderKanban size={20} />
            <span>Projects</span>
          </Link>
          <Link 
            to="/tasks" 
            className={`nav-item ${isActive('/tasks') ? 'active' : ''}`}
          >
            <CheckSquare size={20} />
            <span>Tasks</span>
          </Link>
          <Link 
            to="/profile" 
            className={`nav-item ${isActive('/profile') ? 'active' : ''}`}
          >
            <User size={20} />
            <span>Profile</span>
          </Link>
        </nav>
      </aside>
      <div className="main-content">
        <header className="header">
          <div className="header-left">
            <h2 className="page-title">
              {location.pathname === '/dashboard' && 'Dashboard'}
              {location.pathname.startsWith('/projects') && 'Projects'}
              {location.pathname.startsWith('/tasks') && 'Tasks'}
              {location.pathname === '/profile' && 'Profile'}
            </h2>
          </div>
          <div className="header-right">
            <button className="notification-btn">
              <Bell size={20} />
              {unreadCount && unreadCount > 0 && (
                <span className="badge">{unreadCount}</span>
              )}
            </button>
            <div className="user-menu">
              <span className="user-name">{user?.name}</span>
              <button onClick={logout} className="logout-btn">
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}

