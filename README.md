# CreditChain AI

**Build Your Credit On-Chain Without Banks**

An AI-powered financial twin that monitors your financial behavior, generates a personalized credit score, and mints it as a soulbound NFT on the Polygon blockchain. Empowering millions without traditional credit access to participate in the decentralized lending economy.

## What It Does

CreditChain AI creates your AI-powered financial twin that continuously monitors:

- **Spending Patterns**: Tracks consistency and stability in your financial behavior
- **Income**: Verifies your monthly income on-chain
- **Crypto Activity**: Measures your blockchain transaction history and engagement
- **Financial Behavior**: Analyzes spending habits, savings rate, and financial discipline
- **Loan Repayment History**: Records and evaluates your borrowing and repayment patterns

Based on this comprehensive analysis, the system generates your **On-Chain Credit NFT** (soulbound token) that represents your creditworthiness in the decentralized finance ecosystem.

## Why This Is Revolutionary

### The Problem
Millions of people worldwide cannot access loans because they lack a traditional credit score. Banks exclude entire populations from financial services simply due to the absence of credit history.

### The Solution
CreditChain AI democratizes credit scoring by:

1. **AI-Based Credit Score** (300-850 scale)
   - Machine learning algorithms analyze your financial patterns
   - No need for traditional banking relationships
   - Real-time score updates based on your behavior

2. **On-Chain Verified Income**
   - Blockchain-verified income proof
   - Transparent and tamper-proof financial history
   - Instantly verifiable by any lending platform

3. **Loan Repayment Prediction**
   - AI predicts your likelihood of repaying loans (0-100%)
   - Data-driven risk assessment
   - Helps lenders make informed decisions

4. **Decentralized Credit NFT**
   - Your credit score lives on-chain as a soulbound NFT
   - Portable across any DeFi lending platform
   - You own your financial reputation

### Real-World Impact
Loan platforms and DeFi protocols can use your Credit NFT to:
- Instantly assess your creditworthiness
- Make automated lending decisions
- Offer personalized loan terms
- Reduce fraud and defaults

## How It Works

### 1. User Registration
Create an account and set up your financial profile. Connect your Polygon wallet to enable on-chain features.

### 2. Financial Data Input
Enter and update your financial information:
- Monthly income and expenses
- Crypto activity metrics
- Spending pattern consistency
- Financial behavior indicators

### 3. AI Credit Score Generation
The AI engine analyzes your data using multiple factors:
- **Income Factor**: Higher income improves score (up to 150 points)
- **Savings Rate**: Difference between income and expenses (up to 150 points)
- **Crypto Activity**: Blockchain engagement level (up to 100 points)
- **Spending Pattern**: Consistency in financial behavior (up to 100 points)
- **Behavior Score**: Overall financial discipline (up to 150 points)

**Total Score Range**: 300-850 (similar to FICO)

### 4. Loan History Tracking
Record loans and repayment status to build your credit history:
- Add loan details (amount, due date)
- Track repayment dates
- Monitor your repayment rate
- Improve your score through on-time payments

### 5. NFT Minting
Once your credit score is generated, mint it as a soulbound NFT on Polygon:
- One NFT per user (soulbound = non-transferable)
- Contains your credit score and verification status
- Updates as your financial behavior changes
- Verifiable by any lending platform

### 6. Loan Platform Integration
DeFi lending platforms can:
- Read your on-chain credit NFT
- Verify your income and repayment history
- Make instant lending decisions
- Offer competitive rates based on your score

## Polygon Blockchain Usage

CreditChain AI leverages Polygon for several critical functions:

### 1. Credit Score NFT (ERC-721 Soulbound)
- Minted as a non-transferable NFT on Polygon
- Represents verifiable creditworthiness
- Gas-efficient minting and updates

### 2. ZK Proofs for Privacy
- Zero-knowledge proofs verify income without revealing exact amounts
- Protect sensitive financial data while maintaining verifiability
- Enable privacy-preserving credit checks

### 3. Smart Contracts for Loan Approval
- Automated lending decisions based on on-chain credit scores
- Trustless loan origination without intermediaries
- Instant loan approval/rejection based on programmable criteria

### 4. On-Chain Verification
- All credit scores are verifiable on-chain
- Transparent scoring methodology
- Immutable history of financial behavior

## Why Polygon?

- **Low Transaction Costs**: Affordable minting and updating of credit NFTs
- **Fast Finality**: Instant credit checks and loan approvals
- **Ethereum Compatibility**: Easy integration with existing DeFi protocols
- **Scalability**: Can handle millions of users without congestion
- **Security**: Battle-tested network with strong validator set

## Use Cases

### For Individuals
- Build credit without a bank account
- Access DeFi loans with no traditional credit history
- Improve credit score through good financial behavior
- Own and control your financial reputation

### For Lending Platforms
- Reduce risk through AI-powered credit assessment
- Instant borrower verification
- Lower default rates with predictive analytics
- Expand customer base to underbanked populations

### For DeFi Protocols
- Integrate credit scoring into lending pools
- Offer variable interest rates based on credit
- Reduce collateral requirements for high-credit users
- Build more sophisticated financial products

## Technology Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Blockchain**: Polygon (for NFT minting)
- **Smart Contracts**: Solidity (for Credit NFTs)
- **AI/ML**: Credit scoring algorithms (client-side calculation)

## Getting Started

### Prerequisites
- Node.js 18+ installed
- A Supabase account
- A Polygon wallet (MetaMask recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd creditchain-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up Supabase**
   - Create a new Supabase project
   - The database schema will be automatically created via migrations
   - Copy your project URL and anon key to the `.env` file

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## Database Schema

The application uses four main tables:

### `profiles`
Stores user profile information
- Links to Supabase Auth users
- Stores wallet address for NFT minting

### `financial_data`
Tracks financial metrics and scores
- Monthly income and expenses
- Crypto activity, spending patterns, behavior scores
- Historical financial snapshots

### `loan_history`
Records loan applications and repayments
- Loan amounts and dates
- Repayment status tracking
- Builds credit through repayment history

### `credit_scores`
AI-generated credit scores
- Score (300-850 scale)
- Repayment prediction (0-1)
- Income verification status
- NFT token ID and metadata

All tables have Row Level Security (RLS) enabled to ensure users can only access their own data.

## Features

### AI Credit Scoring
- Real-time credit score calculation
- Multi-factor analysis (income, expenses, behavior, crypto activity)
- Score breakdown and factor visibility
- 300-850 credit score range (industry standard)

### Financial Dashboard
- Overview of income, expenses, and savings
- Visual credit score display with grade (Excellent/Good/Fair/Poor)
- Repayment prediction percentage
- Financial metrics tracking

### Loan Management
- Add loan records with amounts and due dates
- Track loan status (pending, paid, defaulted)
- Mark loans as paid
- Calculate repayment rate
- Build credit through on-time payments

### Wallet Integration
- Connect Polygon wallet
- Mint credit score as soulbound NFT
- View NFT token ID
- On-chain credit verification

### Secure Authentication
- Email/password authentication via Supabase
- Secure session management
- Protected routes and data access
- Row-level security on all database operations

## Security Features

- **Row Level Security (RLS)**: Users can only access their own financial data
- **Secure Authentication**: Industry-standard auth via Supabase
- **Data Encryption**: All sensitive data encrypted at rest
- **Soulbound NFTs**: Credit NFTs cannot be transferred, preventing fraud
- **Privacy-Preserving**: Optional ZK proofs for income verification

## Roadmap

### Phase 1 (Current)
- Basic credit scoring algorithm
- Financial data tracking
- Loan history management
- NFT placeholder functionality

### Phase 2 (Upcoming)
- Smart contract deployment on Polygon
- Actual NFT minting functionality
- Wallet connection integration
- ZK proof implementation for privacy

### Phase 3 (Future)
- Machine learning model improvements
- Integration with DeFi lending platforms
- Credit score history and trends
- Advanced analytics dashboard

### Phase 4 (Vision)
- Cross-chain credit verification
- Institutional lender partnerships
- Mobile application
- Credit improvement recommendations

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For questions, issues, or feature requests:
- Open an issue on GitHub
- Contact the development team
- Check the documentation

## Acknowledgments

- Built with React and Vite
- Database powered by Supabase
- Icons by Lucide React
- Blockchain infrastructure by Polygon

---

**CreditChain AI** - Democratizing credit access through AI and blockchain technology.

Building a more inclusive financial future, one credit score at a time.
