import { useState } from 'react';
import { planAPI } from '../utils/api';
import { Sparkles, Loader, Apple, Dumbbell, Sun, Moon, Sunrise, MessageSquare } from 'lucide-react';

function formatContent(text: string) {
  const lines = text.split('\n');
  const blocks: { type: string; content: string }[] = [];
  let currentBlock: string[] = [];

  for (const line of lines) {
    if (line.startsWith('---')) {
      if (currentBlock.length) {
        blocks.push({ type: 'day', content: currentBlock.join('\n') });
        currentBlock = [];
      }
      continue;
    }
    if (line.startsWith('【') && line.includes('】')) {
      if (line.includes('【description】') || line.includes('【备注】') || line.includes('【说明】')) {
        if (currentBlock.length) {
          blocks.push({ type: 'day', content: currentBlock.join('\n') });
          currentBlock = [];
        }
        blocks.push({ type: 'meta', content: line.replace(/【[^】]*】/, '').trim() });
        continue;
      }
      if (line.includes('【day】') || line.includes('【Day】') || line.includes('【DAY】')) {
        if (currentBlock.length) {
          blocks.push({ type: 'day', content: currentBlock.join('\n') });
          currentBlock = [];
        }
        currentBlock.push(line);
        continue;
      }
    }
    currentBlock.push(line);
  }
  if (currentBlock.length) {
    blocks.push({ type: 'day', content: currentBlock.join('\n') });
  }
  return blocks;
}

function DayCard({ content }: { content: string }) {
  const lines = content.split('\n');
  const dayName = lines[0]?.replace(/【[^】]*】/g, '').trim() || '';
  const items = lines.slice(1).filter(l => l.trim());
  const meals = items.map(line => {
    const match = line.match(/【([^】]*)】(.+)/);
    if (match) return { label: match[1], text: match[2].trim() };
    return null;
  }).filter(Boolean) as { label: string; text: string }[];

  const mealIcons: Record<string, any> = {
    'breakfast': Sunrise, '早餐': Sunrise,
    'lunch': Sun, '午餐': Sun,
    'dinner': Moon, '晚餐': Moon,
  };

  const mealColors: Record<string, string> = {
    'breakfast': '#FFF8E7', '早餐': '#FFF8E7',
    'lunch': '#FDF0EC', '午餐': '#FDF0EC',
    'dinner': '#E8F0EC', '晚餐': '#E8F0EC',
  };

  return (
    <div className="card overflow-hidden">
      {dayName && (
        <div style={{ background: 'linear-gradient(135deg, var(--color-primary), #3A5F50)', padding: '12px 16px' }}>
          <h4 className="text-white font-semibold text-sm">{dayName}</h4>
        </div>
      )}
      <div className="p-4 space-y-3">
        {meals.length > 0 ? meals.map((meal, i) => {
          const Icon = mealIcons[meal.label.toLowerCase()] || Apple;
          return (
            <div key={i} className="rounded-lg p-3" style={{ background: mealColors[meal.label.toLowerCase()] || '#F8F6F4' }}>
              <div className="flex items-center gap-2 mb-1">
                <Icon className="w-4 h-4" style={{ color: 'var(--color-text-secondary)' }} />
                <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--color-text-muted)' }}>{meal.label}</span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text)' }}>{meal.text}</p>
            </div>
          );
        }) : (
          <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--color-text-secondary)' }}>{content.replace(/【[^】]*】/g, '').trim()}</p>
        )}
      </div>
    </div>
  );
}

export default function Plan() {
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<any>(null);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'diet' | 'exercise'>('diet');
  const [customPrompt, setCustomPrompt] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await planAPI.generate(customPrompt.trim() ? { customPrompt } : undefined);
      setPlan(response.data.plan);
    } catch (err: any) {
      setError(err.response?.data?.message || '生成计划失败');
    } finally {
      setLoading(false);
    }
  };

  const dietBlocks = plan ? formatContent(plan.dietPlan) : [];
  const exerciseBlocks = plan ? formatContent(plan.exercisePlan) : [];

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="text-center mb-8 animate-fade-up">
        <h1 style={{ fontFamily: 'var(--font-heading)' }} className="text-3xl font-black">AI 健康计划</h1>
        <p className="text-sm mt-2" style={{ color: 'var(--color-text-secondary)' }}>基于健康档案和体重变化，AI 为您量身定制一周计划</p>
      </div>

      {error && <div className="message-error mb-6 animate-fade-up">{error}</div>}

      <div className="card p-6 mb-8 animate-fade-up">
        <div className="flex items-center gap-2 mb-3">
          <MessageSquare className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
          <label className="text-sm font-semibold" style={{ color: 'var(--color-text-secondary)' }}>给 AI 的额外指令（选填）</label>
        </div>
        <textarea
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          placeholder="例如：我最近在增肌，希望高蛋白饮食；或者我对海鲜过敏，请避开海鲜类食材..."
          rows={3}
          className="input-field resize-none"
          style={{ minHeight: 80 }}
        />
        <div className="flex items-center justify-between mt-4">
          <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            填写越详细，AI 生成的计划越贴合您的需求
          </span>
          <button onClick={handleGenerate} disabled={loading} className="btn-primary">
            {loading ? (
              <><Loader className="w-4 h-4 animate-spin" /> 生成中...</>
            ) : (
              <><Sparkles className="w-4 h-4" /> {plan ? '重新生成' : '生成计划'}</>
            )}
          </button>
        </div>
      </div>

      {plan && (
        <div className="space-y-6 animate-fade-up">
          <div className="flex gap-0" style={{ borderBottom: '1px solid var(--color-border)' }}>
            <button onClick={() => setActiveTab('diet')} className={`tab-btn ${activeTab === 'diet' ? 'active' : ''}`}>
              <Apple className="w-4 h-4" /> 饮食计划
            </button>
            <button onClick={() => setActiveTab('exercise')} className={`tab-btn ${activeTab === 'exercise' ? 'active' : ''}`}>
              <Dumbbell className="w-4 h-4" /> 运动计划
            </button>
          </div>

          {activeTab === 'diet' && (
            <div className="space-y-4">
              {dietBlocks.length > 0 ? dietBlocks.map((block, i) => (
                block.type === 'meta' ? (
                  <div key={i} className="rounded-xl p-4" style={{ background: 'var(--color-sage-light)', border: '1px solid var(--color-sage)' }}>
                    <p className="text-sm" style={{ color: 'var(--color-primary)' }}>{block.content}</p>
                  </div>
                ) : <DayCard key={i} content={block.content} />
              )) : (
                <div className="text-center py-12 card">
                  <Apple className="mx-auto h-8 w-8" style={{ color: 'var(--color-text-muted)' }} />
                  <p className="mt-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>暂无饮食计划数据</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'exercise' && (
            <div className="space-y-4">
              {exerciseBlocks.length > 0 ? exerciseBlocks.map((block, i) => (
                block.type === 'meta' ? (
                  <div key={i} className="rounded-xl p-4" style={{ background: 'var(--color-primary-lighter)', border: '1px solid var(--color-primary)' }}>
                    <p className="text-sm" style={{ color: 'var(--color-primary)' }}>{block.content}</p>
                  </div>
                ) : <DayCard key={i} content={block.content} />
              )) : (
                <div className="text-center py-12 card">
                  <Dumbbell className="mx-auto h-8 w-8" style={{ color: 'var(--color-text-muted)' }} />
                  <p className="mt-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>暂无运动计划数据</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {!plan && !loading && (
        <div className="text-center py-20 card animate-fade-up" style={{ borderStyle: 'dashed' }}>
          <Sparkles className="mx-auto h-12 w-12" style={{ color: 'var(--color-text-muted)' }} />
          <h3 className="text-lg font-bold mt-4" style={{ color: 'var(--color-text)' }}>还没有生成计划</h3>
          <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>在上方输入框中填写额外要求（可选），然后点击按钮生成计划</p>
        </div>
      )}
    </div>
  );
}
