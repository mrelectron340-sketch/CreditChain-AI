import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, LoanHistory } from '../lib/supabase';
import { DollarSign, CheckCircle, Clock, XCircle, Plus } from 'lucide-react';

type Props = {
  onUpdate: () => void;
};

export default function LoanManager({ onUpdate }: Props) {
  const { user } = useAuth();
  const [loans, setLoans] = useState<LoanHistory[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    loan_amount: '',
    due_date: '',
  });

  useEffect(() => {
    loadLoans();
  }, [user]);

  const loadLoans = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('loan_history')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (data) setLoans(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('loan_history')
        .insert({
          user_id: user.id,
          loan_amount: parseFloat(formData.loan_amount),
          due_date: formData.due_date,
          status: 'pending',
        });

      if (error) throw error;

      setFormData({ loan_amount: '', due_date: '' });
      setShowForm(false);
      loadLoans();
      onUpdate();
    } catch (error) {
      console.error('Error adding loan:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsPaid = async (loanId: string) => {
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return;

    try {
      const { error } = await supabase
        .from('loan_history')
        .update({
          status: 'paid',
          repayment_date: new Date().toISOString(),
          repayment_amount: loan.loan_amount,
        })
        .eq('id', loanId);

      if (error) throw error;

      loadLoans();
      onUpdate();
    } catch (error) {
      console.error('Error updating loan:', error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-5 h-5 text-emerald-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-amber-600" />;
      case 'defaulted':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-slate-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'pending':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'defaulted':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <DollarSign className="w-6 h-6 text-emerald-600" />
          <h2 className="text-xl font-bold text-slate-900">Loan History</h2>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="p-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded-lg transition"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-slate-50 rounded-lg space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Loan Amount ($)
            </label>
            <input
              type="number"
              value={formData.loan_amount}
              onChange={(e) => setFormData({ ...formData, loan_amount: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              placeholder="1000"
              min="0"
              step="0.01"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Due Date
            </label>
            <input
              type="date"
              value={formData.due_date}
              onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              required
            />
          </div>

          <div className="flex space-x-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Loan'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold py-2 rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {loans.length === 0 ? (
          <div className="text-center py-8 text-slate-600">
            <p>No loan history yet</p>
            <p className="text-sm text-slate-500 mt-1">Add loans to build your repayment history</p>
          </div>
        ) : (
          loans.map((loan) => (
            <div
              key={loan.id}
              className={`border rounded-lg p-4 ${getStatusColor(loan.status)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    {getStatusIcon(loan.status)}
                    <span className="font-semibold capitalize">{loan.status}</span>
                  </div>
                  <p className="text-2xl font-bold mb-1">
                    ${loan.loan_amount.toLocaleString()}
                  </p>
                  <p className="text-sm">
                    Due: {new Date(loan.due_date).toLocaleDateString()}
                  </p>
                  {loan.repayment_date && (
                    <p className="text-sm mt-1">
                      Paid: {new Date(loan.repayment_date).toLocaleDateString()}
                    </p>
                  )}
                </div>
                {loan.status === 'pending' && (
                  <button
                    onClick={() => markAsPaid(loan.id)}
                    className="px-3 py-1 bg-white hover:bg-slate-50 border border-current rounded-lg text-sm font-medium transition"
                  >
                    Mark Paid
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {loans.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-200">
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Total Borrowed</span>
            <span className="font-semibold text-slate-900">
              ${loans.reduce((sum, loan) => sum + Number(loan.loan_amount), 0).toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-slate-600">Repayment Rate</span>
            <span className="font-semibold text-emerald-600">
              {loans.length > 0
                ? Math.round((loans.filter(l => l.status === 'paid').length / loans.length) * 100)
                : 0}
              %
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
