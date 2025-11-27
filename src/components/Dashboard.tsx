import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Profile, FinancialData, CreditScore } from '../lib/supabase';
import { LogOut, TrendingUp, DollarSign, Activity, Award, Wallet } from 'lucide-react';
import FinancialForm from './FinancialForm';
import CreditScoreCard from './CreditScoreCard';
import LoanManager from './LoanManager';

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [financialData, setFinancialData] = useState<FinancialData | null>(null);
  const [creditScore, setCreditScore] = useState<CreditScore | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    if (!user) return;

    try {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      const { data: financialDataResult } = await supabase
        .from('financial_data')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      const { data: creditScoreResult } = await supabase
        .from('credit_scores')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      setProfile(profileData);
      setFinancialData(financialDataResult);
      setCreditScore(creditScoreResult);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading your financial twin...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Award className="w-8 h-8 text-emerald-600" />
              <div>
                <h1 className="text-2xl font-bold text-slate-900">CreditChain AI</h1>
                <p className="text-sm text-slate-600">Your AI Financial Twin</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-slate-900">{profile?.full_name}</p>
                <p className="text-xs text-slate-600">{profile?.email}</p>
              </div>
              <button
                onClick={signOut}
                className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-sm font-medium text-slate-600">Monthly Income</h3>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              ${financialData?.monthly_income?.toLocaleString() || '0'}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 bg-amber-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-sm font-medium text-slate-600">Monthly Expenses</h3>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              ${financialData?.monthly_expenses?.toLocaleString() || '0'}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Activity className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-sm font-medium text-slate-600">Crypto Activity</h3>
            </div>
            <div className="flex items-baseline space-x-2">
              <p className="text-3xl font-bold text-slate-900">
                {financialData?.crypto_activity_score || 0}
              </p>
              <p className="text-lg text-slate-500">/100</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <CreditScoreCard
            creditScore={creditScore}
            financialData={financialData}
            onRefresh={loadData}
          />

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <Wallet className="w-6 h-6 text-emerald-600" />
              <h2 className="text-xl font-bold text-slate-900">Wallet Connection</h2>
            </div>
            {profile?.wallet_address ? (
              <div className="space-y-4">
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                  <p className="text-sm text-emerald-800 font-medium mb-1">Connected Wallet</p>
                  <p className="text-xs font-mono text-emerald-600 break-all">
                    {profile.wallet_address}
                  </p>
                </div>
                {creditScore?.nft_token_id && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <p className="text-sm text-amber-800 font-medium mb-1">NFT Token ID</p>
                    <p className="text-xs font-mono text-amber-600">
                      {creditScore.nft_token_id}
                    </p>
                    <p className="text-xs text-amber-700 mt-2">
                      Minted on Polygon Network
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-slate-600 mb-4">Connect your Polygon wallet to mint your Credit NFT</p>
                <button className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition">
                  Connect Wallet
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <FinancialForm
            existingData={financialData}
            onSave={loadData}
          />
          <LoanManager onUpdate={loadData} />
        </div>
      </div>
    </div>
  );
}
