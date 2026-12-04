# ChainWatch AI

**AI-Powered Ethereum Wallet Monitoring and Security Investigation Platform**

ChainWatch AI is a full-stack Web3 application that allows users to monitor Ethereum wallets, inspect transaction activity, identify potentially suspicious patterns and investigate wallet behaviour using an AI assistant.

The application combines blockchain data retrieval, rule-based security analysis and Gemini-powered AI investigation in one dashboard.

## Features

### Wallet Management
- User registration and login.
- Secure session management using JWT and HTTP-only cookies.
- Add, view, edit and delete monitored wallets.
- Enable or disable wallet monitoring.
- Wallet ownership isolation between authenticated users.

### Blockchain Integration
- Ethereum Sepolia network integration.
- Wallet balance retrieval.
- Transaction history retrieval using Alchemy.
- Support for native and token transfer records.

### Security Analysis
- Rule-based wallet activity analysis.
- Security alerts based on suspicious transaction patterns.
- Wallet risk investigation.

### AI Investigation
- Gemini-powered AI investigation assistant.
- AI tool calling to retrieve wallet balances, transactions and security analysis.
- Context-aware wallet investigation.
- Structured investigation responses.

### Backend Security
- Password hashing with bcrypt.
- JWT authentication.
- HTTP-only authentication cookies.
- Express rate limiting.
- Request validation using express-validator.
- Security headers using Helmet.
- CORS configuration.
- User-level resource authorization.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite 8 |
| Styling | Tailwind CSS 4 |
| Routing | React Router 7 |
| Icons | Lucide React |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Blockchain | Ethereum Sepolia, Alchemy |
| AI | Google Gemini API |
| Authentication | JWT, bcryptjs |
| Security | Helmet, express-rate-limit, express-validator |

## Architecture

```text
                  USER
                   |
                   v
          React Frontend (Vite)
                   |
             HTTP Requests
                   |
                   v
           Express REST API
                   |
          Authentication Layer
                   |
          Request Validation
                   |
          +--------+--------+
          |        |        |
          v        v        v
       Wallet  Transaction  Security
      Controller Service   Service
          |        |        |
          |        v        |
          |     Alchemy     |
          |     Sepolia     |
          |                 |
          v                 v
             MongoDB
                 |
                 v
          AI Investigation
                 |
                 v
             Gemini API
```

## Project Structure

```text
chainwatch/
│
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── public/
├── src/
│   ├── Auth/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── index.html
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Node.js and npm
- MongoDB database
- Google Gemini API key
- Alchemy Sepolia RPC endpoint

### 1. Clone the repository

```bash
git clone https://github.com/vetrivelas2025ece/chainwatch.git
cd chainwatch
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd Backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `Backend` directory.

```env
PORT=5000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_random_secret

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model

ALCHEMY_SEPOLIA_RPC_URL=your_alchemy_sepolia_rpc_url
```

**Important:** Replace the placeholder values with your own credentials. Never commit `.env` or expose API keys and database credentials publicly.

### 5. Start the backend

From the `Backend` directory:

```bash
npm run dev
```

The API runs at:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 6. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

## Security Considerations

ChainWatch implements several backend security measures:

- Passwords are hashed before storage.
- JWT tokens are stored in HTTP-only cookies.
- Protected routes require authentication.
- Wallet operations are restricted to their respective owners.
- Authentication endpoints have rate limiting.
- Request validation rejects invalid input.
- Helmet adds HTTP security headers.
- CORS restricts the configured frontend origin.

## Limitations and Future Improvements

- Current blockchain integration focuses on Ethereum Sepolia.
- Security alerts use heuristic analysis and do not prove malicious activity.
- AI-generated investigation results are advisory and should not be treated as definitive security verdicts.
- The current frontend API configuration uses a local backend URL.
- Production deployment, automated testing and broader network support can be added in future iterations.

## Future Scope

- Multi-chain wallet monitoring.
- Advanced transaction risk scoring.
- Real-time wallet activity notifications.
- More sophisticated threat detection.
- Agent-driven investigation workflows.
- Expanded blockchain analytics.

## Project Objective

The objective of ChainWatch AI is to explore how blockchain data, backend security engineering and AI agents can work together to make wallet monitoring and investigation more accessible.

**Built as a Web3 and full-stack development portfolio project.**
