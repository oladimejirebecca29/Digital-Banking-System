# 💳 Digital Banking System API

A backend fintech simulation built with Node.js, Express, MongoDB, and JWT authentication.  
It supports user onboarding, account creation, secure transfers, and admin analytics.

---

## 🚀 Features

### 🔐 Authentication
- Register user
- Login user (JWT token generation)
- Protected routes using middleware

### 🏦 Onboarding (NIBSS Simulation)
- BVN validation
- NIN validation
- User verification update

### 💳 Account System
- Create bank account
- Fetch account details
- Check account balance

### 💸 Transfers
- Send money between accounts
- Automatic debit/credit logic
- Transaction history logging

### 📊 Admin Dashboard
- Total users
- Total accounts
- Total transactions

---

## 🧠 Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Postman for testing

---

## 📁 FINAL PROJECT STRUCTURE


Digital Banking System/
│
├── controllers/
│ ├── authController.js
│ ├── onboardingController.js
│ ├── accountController.js
│ ├── transactionController.js
│ ├── adminController.js
│
├── models/
│ ├── User.js
│ ├── Account.js
│ ├── Transaction.js
│
├── routes/
│ ├── authRoutes.js
│ ├── onboardingRoutes.js
│ ├── accountRoutes.js
│ ├── transactionRoutes.js
│ ├── adminRoutes.js
│
├── middleware/
│ └── authMiddleware.js
│
├── services/
│ └── nibssService.js
│
├── utils/
│ └── response.js
│
├── app.js
├── server.js
├── .env
├── .gitignore
└── README.md


---

## 🔐 STANDARD RESPONSE FORMAT

All API responses follow:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
📡 API ROUTES
Auth
POST /api/auth/register
POST /api/auth/login
Onboarding (NIBSS)
POST /api/onboarding/onboard
Account
POST /api/account/create
GET /api/account/:id
GET /api/account/balance/:accountNumber
Transactions
POST /api/transaction/transfer
Admin
GET /api/admin/stats
🧪 POSTMAN DEMO FLOW
Register user
Login → get JWT token
Create account
Onboard user (BVN/NIN validation)
Transfer money
Check admin stats
🔐 SECURITY FEATURES
JWT authentication
Middleware protection
Environment variables (.env)
Input validation
📌 AUTHOR

Digital Banking System Backend Project


---

# 🎤 DEMO SCRIPT (WHAT TO SAY)

```txt
INTRO:
This project is a digital banking backend API built with Node.js, Express, and MongoDB.

It simulates real-world fintech operations including authentication, onboarding, transfers, and admin analytics.

---

AUTH:
Users can register and login. After login, a JWT token is generated which is used to access protected routes.

---

ONBOARDING (NIBSS):
The onboarding module validates BVN and NIN using a simulated NIBSS service. Once validated, the user is marked as verified in the database.

---

ACCOUNT:
After onboarding, users can create bank accounts. Each account has a unique account number and balance.

---

TRANSACTIONS:
Users can transfer money between accounts. The system automatically debits and credits accounts and stores transaction history.

---

ADMIN:
The admin endpoint provides total number of users, accounts, and transactions in the system.

---

CONCLUSION:
This project demonstrates secure API design, authentication, database operations, and fintech logic simulation.
⚙️ .gitignore
node_modules/
.env
npm-debug.log
.DS_Store
dist/
build/