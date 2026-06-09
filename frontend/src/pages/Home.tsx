import { Link } from 'react-router-dom';
import { Leaf, Scale, History, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      title: '健康档案',
      description: '记录年龄、身高、体重、饮食偏好等基本信息。',
      icon: Leaf,
      link: '/profile',
      gradient: 'from-emerald-50 to-green-50',
      iconBg: 'from-emerald-400 to-green-500',
      shadow: 'shadow-emerald-900/10',
    },
    {
      title: 'AI计划生成',
      description: '基于档案和体重变化，AI 为您量身定制一周计划。',
      icon: Sparkles,
      link: '/plan',
      gradient: 'from-amber-50 to-orange-50',
      iconBg: 'from-amber-400 to-orange-500',
      shadow: 'shadow-amber-900/10',
    },
    {
      title: '体重追踪',
      description: '定期记录体重，AI 根据变化趋势动态调整建议。',
      icon: Scale,
      link: '/weight',
      gradient: 'from-sky-50 to-blue-50',
      iconBg: 'from-sky-400 to-blue-500',
      shadow: 'shadow-sky-900/10',
    },
    {
      title: '历史记录',
      description: '查看所有历史体重记录和生成的健康计划。',
      icon: History,
      link: '/history',
      gradient: 'from-rose-50 to-pink-50',
      iconBg: 'from-rose-400 to-pink-500',
      shadow: 'shadow-rose-900/10',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-up">
        <div style={{ background: 'linear-gradient(145deg, var(--color-primary-lighter), #D4E8DC)', width: 72, height: 72, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', boxShadow: '0 8px 24px rgba(45, 74, 62, 0.12)' }}>
          <div style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))', width: 48, height: 48, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Leaf className="w-7 h-7 text-white" />
          </div>
        </div>
        <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }} className="text-4xl sm:text-5xl font-black mt-6 leading-tight">
          智能健康助手
        </h1>
        <p className="text-lg mt-4" style={{ color: 'var(--color-text-secondary)' }}>
          个性化饮食与运动规划，让 AI 帮助您实现健康目标
        </p>

        {!isAuthenticated && (
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/register"
              className="btn-primary text-base px-8 py-3 no-underline"
            >
              开始使用 <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-base font-semibold no-underline transition-all"
              style={{ border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)', background: 'var(--color-surface)', backdropFilter: 'blur(12px)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.color = 'var(--color-primary)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(45, 74, 62, 0.1)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-secondary)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              登录账户
            </Link>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => (
          <Link
            key={feature.title}
            to={feature.link}
            className="card p-6 no-underline group animate-fade-up"
            style={{ display: 'block' }}
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.iconBg} flex items-center justify-center shadow-lg ${feature.shadow}`}>
              <feature.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-base font-bold mt-4 mb-2" style={{ color: 'var(--color-text)' }}>
              {feature.title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              {feature.description}
            </p>
            <div className="flex items-center gap-1 mt-4 text-sm font-medium" style={{ color: 'var(--color-primary)' }}>
              <span className="transition-all duration-300 group-hover:mr-1">了解更多</span>
              <ArrowRight className="w-4 h-4 transition-all duration-300 group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-20 text-center animate-fade-up">
        <div className="card inline-block px-8 py-6" style={{ maxWidth: 560 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--color-primary-lighter)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
            <Leaf className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
            <span style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary)' }} className="font-bold text-base">温馨提示</span>
            <br />
            使用前请先填写健康档案，档案越详细，AI 生成的计划越精准。
            定期记录体重变化，AI 会根据趋势动态调整您的健康计划。
          </p>
        </div>
      </div>
    </div>
  );
}
