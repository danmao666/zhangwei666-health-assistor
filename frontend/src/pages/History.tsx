import { useState, useEffect } from 'react';
import { planAPI, weightAPI } from '../utils/api';
import { History, FileText, Scale, Trash2, ChevronDown, ChevronUp, Apple, Dumbbell } from 'lucide-react';

export default function HistoryPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [weights, setWeights] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedPlan, setExpandedPlan] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'weight' | 'plan'>('weight');

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [plansRes, weightsRes] = await Promise.all([
        planAPI.getHistory(),
        weightAPI.getHistory(),
      ]);
      setPlans(plansRes.data);
      setWeights(weightsRes.data);
    } catch (err) {
      setError('加载数据失败');
    } finally {
      setLoading(false);
    }
  };

  const togglePlan = (id: number) => setExpandedPlan(expandedPlan === id ? null : id);

  const handleDeletePlan = async (id: number) => {
    if (!confirm('确定要删除这条计划吗？')) return;
    try {
      await planAPI.delete(id);
      setPlans(plans.filter(p => p.id !== id));
    } catch (err) {
      setError('删除失败');
    }
  };

  const handleDeleteWeight = async (id: number) => {
    if (!confirm('确定要删除这条记录吗？')) return;
    try {
      await weightAPI.delete(id);
      setWeights(weights.filter(w => w.id !== id));
    } catch (err) {
      setError('删除失败');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse-soft text-sm" style={{ color: 'var(--color-text-muted)' }}>加载中...</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="text-center mb-8 animate-fade-up">
        <h1 style={{ fontFamily: 'var(--font-heading)' }} className="text-3xl font-black">历史记录</h1>
        <p className="text-sm mt-2" style={{ color: 'var(--color-text-secondary)' }}>查看和管理您的所有健康数据</p>
      </div>

      {error && <div className="message-error mb-6">{error} <button onClick={() => setError('')} className="float-right font-bold" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}>&times;</button></div>}

      <div className="flex gap-0 mb-6 animate-fade-up" style={{ borderBottom: '1px solid var(--color-border)' }}>
        <button onClick={() => setActiveTab('weight')} className={`tab-btn ${activeTab === 'weight' ? 'active' : ''}`}>
          <Scale className="w-4 h-4" /> 体重记录（{weights.length}）
        </button>
        <button onClick={() => setActiveTab('plan')} className={`tab-btn ${activeTab === 'plan' ? 'active' : ''}`}>
          <History className="w-4 h-4" /> 健康计划（{plans.length}）
        </button>
      </div>

      {activeTab === 'weight' && (
        <div className="card overflow-hidden animate-fade-up">
          {weights.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <Scale className="mx-auto h-10 w-10" style={{ color: 'var(--color-text-muted)' }} />
              <p className="mt-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>还没有体重记录</p>
            </div>
          ) : (
            <table className="min-w-full">
              <thead>
                <tr style={{ background: 'var(--color-bg)' }}>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>日期</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>体重</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {weights.map((record) => (
                  <tr key={record.id} className="transition-colors" style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                    <td className="px-6 py-4 text-sm" style={{ color: 'var(--color-text)' }}>{record.recordDate}</td>
                    <td className="px-6 py-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>{record.weight} kg</td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => handleDeleteWeight(record.id)}
                        className="transition-colors p-1.5 rounded-lg border-none cursor-pointer"
                        style={{ color: 'var(--color-text-muted)', background: 'none' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-accent-lighter)'; e.currentTarget.style.color = 'var(--color-accent)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-text-muted)'; }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {activeTab === 'plan' && (
        <div className="space-y-3 animate-fade-up">
          {plans.length === 0 ? (
            <div className="card px-6 py-12 text-center">
              <FileText className="mx-auto h-10 w-10" style={{ color: 'var(--color-text-muted)' }} />
              <p className="mt-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>还没有生成过计划</p>
            </div>
          ) : (
            plans.map((plan) => (
              <div key={plan.id} className="card overflow-hidden transition-all">
                <div
                  onClick={() => togglePlan(plan.id)}
                  className="flex items-center justify-between px-6 py-4 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--color-primary-lighter)' }}>
                      <FileText className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>第{plan.weekStartDate}周计划</div>
                      <div className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                        {new Date(plan.createdAt).toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDeletePlan(plan.id); }}
                      className="transition-colors p-2 rounded-lg border-none cursor-pointer"
                      style={{ color: 'var(--color-text-muted)', background: 'none' }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-accent-lighter)'; e.currentTarget.style.color = 'var(--color-accent)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-text-muted)'; }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    {expandedPlan === plan.id ? (
                      <ChevronUp className="w-5 h-5" style={{ color: 'var(--color-text-muted)' }} />
                    ) : (
                      <ChevronDown className="w-5 h-5" style={{ color: 'var(--color-text-muted)' }} />
                    )}
                  </div>
                </div>

                {expandedPlan === plan.id && (
                  <div className="px-6 pb-4 space-y-3" style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: 16 }}>
                    <div className="rounded-xl p-4" style={{ background: 'var(--color-sage-light)', border: '1px solid var(--color-sage)' }}>
                      <div className="flex items-center gap-2 mb-2">
                        <Apple className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
                        <h4 className="text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>饮食计划</h4>
                      </div>
                      <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans" style={{ color: 'var(--color-text)' }}>{plan.dietPlan}</pre>
                    </div>
                    <div className="rounded-xl p-4" style={{ background: 'var(--color-primary-lighter)', border: '1px solid var(--color-primary)' }}>
                      <div className="flex items-center gap-2 mb-2">
                        <Dumbbell className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
                        <h4 className="text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>运动计划</h4>
                      </div>
                      <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans" style={{ color: 'var(--color-text)' }}>{plan.exercisePlan}</pre>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
