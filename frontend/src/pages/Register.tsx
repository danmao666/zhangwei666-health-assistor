import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../utils/api';
import { Leaf, Eye, EyeOff } from 'lucide-react';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }
    if (password.length < 6) {
      setError('密码至少6个字符');
      return;
    }

    setLoading(true);
    try {
      const response = await authAPI.register(username, password);
      const { token, user } = response.data;
      login(token, user);
      navigate('/profile');
    } catch (err: any) {
      setError(err.response?.data?.message || '注册失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md animate-fade-up">
        <div className="card p-8">
          <div className="text-center mb-8">
            <div style={{ background: 'linear-gradient(145deg, var(--color-primary-lighter), #D4E8DC)', width: 56, height: 56, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', boxShadow: '0 4px 16px rgba(45, 74, 62, 0.1)' }}>
              <Leaf className="w-6 h-6" style={{ color: 'var(--color-primary)' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)' }} className="text-2xl font-bold">创建账户</h2>
            <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>
              已有账户？
              <Link to="/login" style={{ color: 'var(--color-primary)' }} className="font-semibold ml-1 no-underline hover:underline">
                立即登录
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <div className="message-error">{error}</div>}

            <div>
              <label className="input-label" htmlFor="username">用户名</label>
              <input
                id="username"
                type="text"
                required
                minLength={3}
                className="input-field"
                placeholder="用户名（至少3个字符）"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div>
              <label className="input-label" htmlFor="password">密码</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  className="input-field"
                  style={{ paddingRight: 40 }}
                  placeholder="密码（至少6个字符）"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: 0 }}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="input-label" htmlFor="confirmPassword">确认密码</label>
              <input
                id="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                required
                className="input-field"
                placeholder="再次输入密码"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? '注册中...' : '注册'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
