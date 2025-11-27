import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, CreditScore, FinancialData } from '../lib/supabase';
import { Award, Sparkles, CheckCircle, XCircle } from 'lucide-react';

type Props = {
  creditScore: CreditScore | null;
  financialData: FinancialData | null;
  onRefresh: () => void;
};

export default function CreditScoreCard({ creditScore, financialData, onRefresh }: Props) {
  const { user } = useAuth();
  const [generating, setGenerating] = useState(false);

  const calculateCreditScore = () => {
    if (!financialData) return 300;

    const incomeScore = Math.min((financialData.monthly_income / 10000) * 100, 150);
    const savingsRate = financialData.monthly_income > 0
      ? ((financialData.monthly_income - financialData.monthly_expenses) / financialData.monthly_income) * 100
      : 0;
    const savingsScore = Math.min(savingsRate * 2, 150);
    const cryptoScore = (financialData.crypto_activity_score / 100) * 100;
    const spendingScore = (financialData.spending_pattern_score / 100) * 100;
    const behaviorScore = (financialData.behavior_score / 100) * 150;

    const totalScore = 300 + incomeScore + savingsScore + cryptoScore + spendingScore + behaviorScore;
    return Math.min(Math.round(totalScore), 850);
  };

  const calculateRepaymentPrediction = () => {
    if (!financialData) return 0.5;

    const scores = [
      financialData.crypto_activity_score,
      financialData.spending_pattern_score,
      financialData.behavior_score,
    ];
    const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;

    return Math.min(Math.max(avgScore / 100, 0), 1);
  };

  const generateCreditScore = async () => {
    if (!user || !financialData) return;

    setGenerating(true);
    try {
      const calculatedScore = calculateCreditScore();
      const repaymentPred = calculateRepaymentPrediction();

      const scoreFactors = {
        income_factor: Math.min((financialData.monthly_income / 10000) * 100, 150),
        savings_rate: financialData.monthly_income > 0
          ? ((financialData.monthly_income - financialData.monthly_expenses) / financialData.monthly_income) * 100
          : 0,
        crypto_activity: financialData.crypto_activity_score,
        spending_pattern: financialData.spending_pattern_score,
        behavior: financialData.behavior_score,
      };

      const { error } = await supabase
        .from('credit_scores')
        .insert({
          user_id: user.id,
          credit_score: calculatedScore,
          income_verification: financialData.monthly_income > 0,
          repayment_prediction: repaymentPred,
          score_factors: scoreFactors,
        });

      if (error) throw error;

      onRefresh();
    } catch (error) {
      console.error('Error generating credit score:', error);
    } finally {
      setGenerating(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 750) return 'text-emerald-600';
    if (score >= 650) return 'text-blue-600';
    if (score >= 550) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreGrade = (score: number) => {
    if (score >= 750) return 'Excellent';
    if (score >= 650) return 'Good';
    if (score >= 550) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-xl shadow-lg p-6 text-white">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Award className="w-8 h-8" />
          <h2 className="text-2xl font-bold">AI Credit Score</h2>
        </div>
        {creditScore && (
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
            Updated {new Date(creditScore.updated_at).toLocaleDateString()}
          </span>
        )}
      </div>

      {creditScore ? (
        <div className="space-y-6">
          <div className="text-center">
            <div className={`text-6xl font-bold mb-2 ${getScoreColor(creditScore.credit_score)} bg-white rounded-2xl py-8`}>
              {creditScore.credit_score}
            </div>
            <p className="text-xl font-semibold mt-4">{getScoreGrade(creditScore.credit_score)}</p>
            <p className="text-emerald-100 text-sm">Range: 300-850</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between bg-white/10 rounded-lg p-3">
              <span className="text-sm">Income Verified</span>
              {creditScore.income_verification ? (
                <CheckCircle className="w-5 h-5 text-emerald-300" />
              ) : (
                <XCircle className="w-5 h-5 text-red-300" />
              )}
            </div>

            <div className="bg-white/10 rounded-lg p-3">
              <div className="flex justify-between mb-2">
                <span className="text-sm">Repayment Likelihood</span>
                <span className="text-sm font-bold">
                  {(creditScore.repayment_prediction * 100).toFixed(0)}%
                </span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div
                  className="bg-white rounded-full h-2 transition-all"
                  style={{ width: `${creditScore.repayment_prediction * 100}%` }}
                />
              </div>
            </div>

            {creditScore.nft_token_id ? (
              <div className="bg-amber-500/20 border border-amber-300/30 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  <span className="text-sm font-medium">NFT Minted</span>
                </div>
                <p className="text-xs text-amber-100 mt-1 font-mono">
                  Token: {creditScore.nft_token_id}
                </p>
              </div>
            ) : (
              <button className="w-full bg-white/20 hover:bg-white/30 border border-white/30 rounded-lg py-3 font-medium transition">
                Mint Credit NFT
              </button>
            )}
          </div>

          <button
            onClick={generateCreditScore}
            disabled={generating}
            className="w-full bg-white text-emerald-700 hover:bg-emerald-50 rounded-lg py-3 font-semibold transition disabled:opacity-50"
          >
            {generating ? 'Recalculating...' : 'Recalculate Score'}
          </button>
        </div>
      ) : (
        <div className="text-center py-8">
          <Sparkles className="w-16 h-16 mx-auto mb-4 opacity-80" />
          <p className="text-lg mb-6">Generate your AI-powered credit score</p>
          {financialData ? (
            <button
              onClick={generateCreditScore}
              disabled={generating}
              className="px-8 py-3 bg-white text-emerald-700 hover:bg-emerald-50 rounded-lg font-semibold transition disabled:opacity-50"
            >
              {generating ? 'Generating...' : 'Generate Credit Score'}
            </button>
          ) : (
            <p className="text-emerald-100 text-sm">Please add your financial data first</p>
          )}
        </div>
      )}
    </div>
  );
}
