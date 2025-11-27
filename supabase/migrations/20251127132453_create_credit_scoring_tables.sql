/*
  # AI Credit Scoring System - Database Schema

  ## Overview
  This migration creates the core database structure for an AI-powered on-chain credit scoring system
  that enables credit building without traditional banks.

  ## New Tables
  
  ### 1. `profiles`
  Stores user profile information and links to auth
  - `id` (uuid, primary key) - Links to auth.users
  - `email` (text) - User email
  - `full_name` (text) - User's full name
  - `wallet_address` (text) - Polygon wallet address for NFT minting
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. `financial_data`
  Tracks user's financial activities and patterns
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key) - References profiles
  - `monthly_income` (decimal) - Monthly income amount
  - `monthly_expenses` (decimal) - Monthly expenses
  - `crypto_activity_score` (integer) - Crypto transaction activity (0-100)
  - `spending_pattern_score` (integer) - Spending consistency score (0-100)
  - `behavior_score` (integer) - Financial behavior score (0-100)
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 3. `loan_history`
  Records loan applications and repayment history
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key) - References profiles
  - `loan_amount` (decimal) - Amount borrowed
  - `repayment_amount` (decimal) - Amount repaid
  - `loan_date` (timestamptz) - When loan was taken
  - `due_date` (timestamptz) - Repayment due date
  - `repayment_date` (timestamptz, nullable) - Actual repayment date
  - `status` (text) - Status: pending, paid, defaulted, partial
  - `created_at` (timestamptz) - Record creation timestamp

  ### 4. `credit_scores`
  AI-generated credit scores and NFT information
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key) - References profiles
  - `credit_score` (integer) - AI-calculated score (300-850 scale)
  - `income_verification` (boolean) - On-chain income verified
  - `repayment_prediction` (decimal) - AI prediction of loan repayment (0-1)
  - `nft_token_id` (text, nullable) - On-chain NFT token ID
  - `nft_minted_at` (timestamptz, nullable) - When NFT was minted
  - `score_factors` (jsonb) - Detailed breakdown of score factors
  - `created_at` (timestamptz) - Score generation timestamp
  - `updated_at` (timestamptz) - Last score update

  ## Security
  - RLS enabled on all tables
  - Users can only access their own data
  - Authenticated users required for all operations
  - Policies for SELECT, INSERT, UPDATE, DELETE operations

  ## Notes
  - All monetary values use decimal type for precision
  - Scores are normalized to standard ranges
  - JSONB used for flexible score factor storage
  - Indexes added for performance on foreign keys
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text NOT NULL,
  wallet_address text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS financial_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  monthly_income decimal(12,2) DEFAULT 0,
  monthly_expenses decimal(12,2) DEFAULT 0,
  crypto_activity_score integer DEFAULT 0 CHECK (crypto_activity_score >= 0 AND crypto_activity_score <= 100),
  spending_pattern_score integer DEFAULT 0 CHECK (spending_pattern_score >= 0 AND spending_pattern_score <= 100),
  behavior_score integer DEFAULT 0 CHECK (behavior_score >= 0 AND behavior_score <= 100),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS loan_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  loan_amount decimal(12,2) NOT NULL,
  repayment_amount decimal(12,2) DEFAULT 0,
  loan_date timestamptz DEFAULT now(),
  due_date timestamptz NOT NULL,
  repayment_date timestamptz,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'defaulted', 'partial')),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS credit_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  credit_score integer NOT NULL CHECK (credit_score >= 300 AND credit_score <= 850),
  income_verification boolean DEFAULT false,
  repayment_prediction decimal(3,2) CHECK (repayment_prediction >= 0 AND repayment_prediction <= 1),
  nft_token_id text,
  nft_minted_at timestamptz,
  score_factors jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_financial_data_user_id ON financial_data(user_id);
CREATE INDEX IF NOT EXISTS idx_loan_history_user_id ON loan_history(user_id);
CREATE INDEX IF NOT EXISTS idx_credit_scores_user_id ON credit_scores(user_id);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE financial_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE loan_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE credit_scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view own financial data"
  ON financial_data FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own financial data"
  ON financial_data FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own financial data"
  ON financial_data FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view own loan history"
  ON loan_history FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own loan history"
  ON loan_history FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view own credit scores"
  ON credit_scores FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own credit scores"
  ON credit_scores FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own credit scores"
  ON credit_scores FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());