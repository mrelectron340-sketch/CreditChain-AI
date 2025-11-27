import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, FinancialData } from '../lib/supabase';
import { TrendingUp, Save } from 'lucide-react';

type Props = {
  existingData: FinancialData | null;
  onSave: () => void;
};

export default function FinancialForm({ existingData, onSave }: Props) {
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    monthly_income: '',
    monthly_expenses: '',
    crypto_activity_score: '0',
    spending_pattern_score: '0',
    behavior_score: '0',
  });

  useEffect(() => {
    if (existingData) {
      setFormData({
        monthly_income: existingData.monthly_income.toString(),
        monthly_expenses: existingData.monthly_expenses.toString(),
        crypto_activity_score: existingData.crypto_activity_score.toString(),
        spending_pattern_score: existingData.spending_pattern_score.toString(),
        behavior_score: existingData.behavior_score.toString(),
      });
    }
  }, [existingData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('financial_data')
        .insert({
          user_id: user.id,
          monthly_income: parseFloat(formData.monthly_income) || 0,
          monthly_expenses: parseFloat(formData.monthly_expenses) || 0,
          crypto_activity_score: parseInt(formData.crypto_activity_score) || 0,
          spending_pattern_score: parseInt(formData.spending_pattern_score) || 0,
          behavior_score: parseInt(formData.behavior_score) || 0,
        });

      if (error) throw error;

      onSave();
    } catch (error) {
      console.error('Error saving financial data:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <TrendingUp className="w-6 h-6 text-emerald-600" />
        <h2 className="text-xl font-bold text-slate-900">Update Financial Data</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Monthly Income ($)
            </label>
            <input
              type="number"
              value={formData.monthly_income}
              onChange={(e) => setFormData({ ...formData, monthly_income: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              placeholder="5000"
              min="0"
              step="0.01"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Monthly Expenses ($)
            </label>
            <input
              type="number"
              value={formData.monthly_expenses}
              onChange={(e) => setFormData({ ...formData, monthly_expenses: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              placeholder="3000"
              min="0"
              step="0.01"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Crypto Activity Score (0-100)
          </label>
          <input
            type="range"
            value={formData.crypto_activity_score}
            onChange={(e) => setFormData({ ...formData, crypto_activity_score: e.target.value })}
            className="w-full"
            min="0"
            max="100"
          />
          <div className="flex justify-between text-xs text-slate-600 mt-1">
            <span>No Activity</span>
            <span className="font-semibold text-emerald-600">{formData.crypto_activity_score}</span>
            <span>Very Active</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Spending Pattern Score (0-100)
          </label>
          <input
            type="range"
            value={formData.spending_pattern_score}
            onChange={(e) => setFormData({ ...formData, spending_pattern_score: e.target.value })}
            className="w-full"
            min="0"
            max="100"
          />
          <div className="flex justify-between text-xs text-slate-600 mt-1">
            <span>Erratic</span>
            <span className="font-semibold text-emerald-600">{formData.spending_pattern_score}</span>
            <span>Consistent</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Financial Behavior Score (0-100)
          </label>
          <input
            type="range"
            value={formData.behavior_score}
            onChange={(e) => setFormData({ ...formData, behavior_score: e.target.value })}
            className="w-full"
            min="0"
            max="100"
          />
          <div className="flex justify-between text-xs text-slate-600 mt-1">
            <span>Poor</span>
            <span className="font-semibold text-emerald-600">{formData.behavior_score}</span>
            <span>Excellent</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50 flex items-center justify-center space-x-2"
        >
          <Save className="w-5 h-5" />
          <span>{saving ? 'Saving...' : 'Save Financial Data'}</span>
        </button>

        <p className="text-xs text-slate-500 text-center">
          This data feeds your AI credit score calculation
        </p>
      </form>
    </div>
  );
}
