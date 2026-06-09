import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { Leaf, User, FileText, Scale, History, LogOut, Menu, X } from 'lucide-react';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { to: '/profile', label: '健康档案', icon: User },
    { to: '/plan', label: 'AI计划', icon: FileText },
    { to: '/weight', label: '体重追踪', icon: Scale },
    { to: '/history', label: '历史记录', icon: History },
  ];

  return (
    <nav style={{ background: 'rgba(255, 255, 255, 0.82)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(234, 226, 217, 0.3)', boxShadow: '0 1px 20px rgba(44, 36, 32, 0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 no-underline" style={{ color: 'var(--color-primary)' }}>
            <div style={{ background: 'var(--color-primary-lighter)', width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Leaf className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
            </div>
            <span style={{ fontFamily: 'var(--font-heading)' }} className="text-lg font-bold">智能健康助手</span>
          </Link>

          {isAuthenticated && (
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium no-underline transition-all"
                  style={{ color: 'var(--color-text-secondary)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-primary-lighter)'; e.currentTarget.style.color = 'var(--color-primary)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-text-secondary)'; }}
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <span className="hidden sm:block text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  {user?.username}
                </span>
                <button
                  onClick={handleLogout}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border-none cursor-pointer transition-all"
                  style={{ background: 'var(--color-accent-lighter)', color: 'var(--color-accent)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#F8E0D8'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--color-accent-lighter)'; }}
                >
                  <LogOut className="w-4 h-4" />
                  退出
                </button>
                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="md:hidden flex items-center p-2 rounded-lg border-none cursor-pointer"
                  style={{ background: 'none', color: 'var(--color-text-secondary)' }}
                >
                  {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg text-sm font-medium no-underline transition-all"
                  style={{ color: 'var(--color-primary)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-primary-lighter)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                >
                  登录
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg text-sm font-medium no-underline transition-all"
                  style={{ background: 'var(--color-primary)', color: 'white' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-primary-light)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--color-primary)'; }}
                >
                  注册
                </Link>
              </div>
            )}
          </div>
        </div>

        {isAuthenticated && mobileOpen && (
          <div style={{ borderTop: '1px solid var(--color-border-light)' }} className="py-2 md:hidden animate-fade-up">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-3 rounded-lg text-sm font-medium no-underline"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                <link.icon className="w-4 h-4" />
                {link.label}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-3 rounded-lg text-sm font-medium w-full border-none cursor-pointer mt-1"
              style={{ background: 'var(--color-accent-lighter)', color: 'var(--color-accent)' }}
            >
              <LogOut className="w-4 h-4" />
              退出登录
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
