import { useState, useEffect } from 'react';
import { profileAPI } from '../utils/api';
import { User, Save, CheckCircle } from 'lucide-react';

export default function Profile() {
  const [formData, setFormData] = useState({
    age: '',
    gender: 'male',
    height: '',
    weight: '',
    activity_level: 'medium',
    diet_preference: 'balanced',
    health_goal: 'maintain',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await profileAPI.get();
      if (response.data) {
        setFormData({
          age: response.data.age.toString(),
          gender: response.data.gender,
          height: response.data.height.toString(),
          weight: response.data.weight.toString(),
          activity_level: response.data.activityLevel || '',
          diet_preference: response.data.dietPreference || '',
          health_goal: response.data.healthGoal || '',
        });
      }
    } catch (err: any) {
      if (err.response?.status !== 404) {
        setError('加载档案失败');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      await profileAPI.createOrUpdate({
        age: parseInt(formData.age),
        gender: formData.gender,
        height: parseFloat(formData.height),
        weight: parseFloat(formData.weight),
        activityLevel: formData.activity_level,
        dietPreference: formData.diet_preference,
        healthGoal: formData.health_goal,
      });
      setMessage('档案保存成功！');
      setTimeout(() => setMessage(''), 3000);
    } catch (err: any) {
      setError(err.response?.data?.message || '保存失败');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 animate-fade-up">
      <div className="card overflow-hidden">
        <div className="px-6 py-5" style={{ borderBottom: '1px solid var(--color-border-light)' }}>
          <div className="flex items-center gap-3">
            <div style={{ background: 'var(--color-primary-lighter)', width: 40, height: 40, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
            </div>
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)' }} className="text-lg font-bold">健康档案</h3>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>填写基本信息以便生成个性化健康计划</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {message && <div className="message-success mb-5"><CheckCircle className="w-5 h-5" />{message}</div>}
          {error && <div className="message-error mb-5">{error}</div>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="input-label" htmlFor="age">年龄（岁）</label>
              <input type="number" name="age" id="age" required min="10" max="120" value={formData.age} onChange={handleChange} className="input-field" placeholder="如：25" />
            </div>
            <div>
              <label className="input-label" htmlFor="gender">性别</label>
              <select name="gender" id="gender" value={formData.gender} onChange={handleChange} className="select-field">
                <option value="male">男</option>
                <option value="female">女</option>
              </select>
            </div>
            <div>
              <label className="input-label" htmlFor="height">身高（cm）</label>
              <input type="number" name="height" id="height" required min="50" max="300" step="0.1" value={formData.height} onChange={handleChange} className="input-field" placeholder="如：170" />
            </div>
            <div>
              <label className="input-label" htmlFor="weight">体重（kg）</label>
              <input type="number" name="weight" id="weight" required min="20" max="300" step="0.1" value={formData.weight} onChange={handleChange} className="input-field" placeholder="如：65" />
            </div>
            <div>
              <label className="input-label" htmlFor="activity_level">活动水平</label>
              <select name="activity_level" id="activity_level" value={formData.activity_level} onChange={handleChange} className="select-field">
                <option value="low">低（久坐不动）</option>
                <option value="medium">中（每周运动1-3次）</option>
                <option value="high">高（每周运动4-7次）</option>
              </select>
            </div>
            <div>
              <label className="input-label" htmlFor="diet_preference">饮食偏好</label>
              <select name="diet_preference" id="diet_preference" value={formData.diet_preference} onChange={handleChange} className="select-field">
                <option value="balanced">均衡饮食</option>
                <option value="vegetarian">素食</option>
                <option value="high_protein">高蛋白</option>
                <option value="low_carb">低碳水</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="input-label" htmlFor="health_goal">健康目标</label>
              <select name="health_goal" id="health_goal" value={formData.health_goal} onChange={handleChange} className="select-field">
                <option value="lose_weight">减肥</option>
                <option value="gain_muscle">增肌</option>
                <option value="maintain">保持健康</option>
              </select>
            </div>
          </div>

          <div className="mt-6 pt-5" style={{ borderTop: '1px solid var(--color-border-light)' }}>
            <button type="submit" disabled={loading} className="btn-primary">
              <Save className="w-4 h-4" />
              {loading ? '保存中...' : '保存档案'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
