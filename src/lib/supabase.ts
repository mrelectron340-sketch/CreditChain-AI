import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  email: string;
  full_name: string;
  wallet_address: string | null;
  created_at: string;
  updated_at: string;
};

export type FinancialData = {
  id: string;
  user_id: string;
  monthly_income: number;
  monthly_expenses: number;
  crypto_activity_score: number;
  spending_pattern_score: number;
  behavior_score: number;
  created_at: string;
  updated_at: string;
};

export type LoanHistory = {
  id: string;
  user_id: string;
  loan_amount: number;
  repayment_amount: number;
  loan_date: string;
  due_date: string;
  repayment_date: string | null;
  status: 'pending' | 'paid' | 'defaulted' | 'partial';
  created_at: string;
};

export type CreditScore = {
  id: string;
  user_id: string;
  credit_score: number;
  income_verification: boolean;
  repayment_prediction: number;
  nft_token_id: string | null;
  nft_minted_at: string | null;
  score_factors: Record<string, unknown>;
  created_at: string;
  updated_at: string;
};
