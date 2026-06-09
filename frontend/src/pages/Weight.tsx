import { useState, useEffect } from 'react';
import { weightAPI } from '../utils/api';
import { Scale, TrendingDown, TrendingUp, Minus, Trash2, Plus } from 'lucide-react';

export default function Weight() {
  const [weight, setWeight] = useState('');
  const [recordDate, setRecordDate] = useState(new Date().toISOString().split('T')[0]);
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => { loadRecords(); }, []);

  const loadRecords = async () => {
    try {
      const response = await weightAPI.getHistory();
      setRecords(response.data);
    } catch (err) {
      setError('加载记录失败');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      await weightAPI.record({ weight: parseFloat(weight), record_date: recordDate });
      setMessage('体重记录成功！');
      setWeight('');
      loadRecords();
      setTimeout(() => setMessage(''), 3000);
    } catch (err: any) {
      setError(err.response?.data?.message || '记录失败');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除这条记录吗？')) return;
    try {
      await weightAPI.delete(id);
      loadRecords();
    } catch (err) {
      setError('删除失败');
    }
  };

  const getWeightChange = () => {
    if (records.length < 2) return null;
    const sorted = [...records].sort((a, b) =>
      new Date(a.recordDate).getTime() - new Date(b.recordDate).getTime()
    );
    const first = sorted[0].weight;
    const last = sorted[sorted.length - 1].weight;
    const change = last - first;
    return { change, first, last };
  };

  const weightChange = getWeightChange();

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="text-center mb-8 animate-fade-up">
        <h1 style={{ fontFamily: 'var(--font-heading)' }} className="text-3xl font-black">体重追踪</h1>
        <p className="text-sm mt-2" style={{ color: 'var(--color-text-secondary)' }}>定期记录体重，跟踪您的健康进展</p>
      </div>

      {weightChange && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 animate-fade-up">
          {[
            { label: '初始体重', value: `${weightChange.first}kg`, color: 'var(--color-text)' },
            { label: '当前体重', value: `${weightChange.last}kg`, color: 'var(--color-primary)' },
            {
              label: '体重变化',
              value: weightChange.change < 0
                ? `${weightChange.change.toFixed(1)}kg`
                : weightChange.change > 0
                  ? `+${weightChange.change.toFixed(1)}kg`
                  : '0kg',
              color: weightChange.change < 0 ? 'var(--color-success)' : weightChange.change > 0 ? 'var(--color-error)' : 'var(--color-text-muted)',
              icon: weightChange.change < 0 ? TrendingDown : weightChange.change > 0 ? TrendingUp : Minus,
            },
          ].map((stat, i) => (
            <div key={i} className="card p-5">
              <div className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>{stat.label}</div>
              <div className="mt-1 flex items-center gap-1.5" style={{ fontSize: 24, fontWeight: 700, color: stat.color }}>
                {stat.icon && <stat.icon className="w-5 h-5" />}
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card mb-8 animate-fade-up">
        <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--color-border-light)' }}>
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
            <h3 style={{ fontFamily: 'var(--font-heading)' }} className="font-bold">记录体重</h3>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {message && <div className="message-success mb-5">{message}</div>}
          {error && <div className="message-error mb-5">{error}</div>}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div>
              <label className="input-label" htmlFor="weight">体重（kg）</label>
              <input type="number" step="0.1" required value={weight} onChange={(e) => setWeight(e.target.value)} className="input-field" placeholder="输入体重" />
            </div>
            <div>
              <label className="input-label" htmlFor="recordDate">记录日期</label>
              <input type="date" required value={recordDate} onChange={(e) => setRecordDate(e.target.value)} className="input-field" />
            </div>
            <div>
              <button type="submit" disabled={loading} className="btn-primary w-full">
                <Plus className="w-4 h-4" />
                {loading ? '保存中...' : '添加记录'}
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="card animate-fade-up">
        <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--color-border-light)' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)' }} className="font-bold">历史记录</h3>
        </div>

        {records.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>还没有体重记录</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr style={{ background: 'var(--color-bg)' }}>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>日期</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>体重</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>变化</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>操作</th>
                </tr>
              </thead>
              <tbody style={{ borderTop: '1px solid var(--color-border-light)' }}>
                {records.map((record, index) => {
                  const prevRecord = index < records.length - 1 ? records[index + 1] : null;
                  const change = prevRecord ? record.weight - prevRecord.weight : 0;
                  return (
                    <tr key={record.id} className="transition-colors hover:bg-opacity-50" style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                      <td className="px-6 py-4 text-sm" style={{ color: 'var(--color-text)' }}>{record.recordDate}</td>
                      <td className="px-6 py-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>{record.weight} kg</td>
                      <td className="px-6 py-4 text-sm">
                        {change !== 0 && (
                          <span style={{ color: change < 0 ? 'var(--color-success)' : 'var(--color-error)' }}>
                            {change > 0 ? '+' : ''}{change.toFixed(1)}kg
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => handleDelete(record.id)}
                          className="transition-colors p-1.5 rounded-lg border-none cursor-pointer"
                          style={{ color: 'var(--color-text-muted)', background: 'none' }}
                          onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-accent-lighter)'; e.currentTarget.style.color = 'var(--color-accent)'; }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-text-muted)'; }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
