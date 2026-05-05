const express = require("express");
const app = express();

app.use(express.json());

/**
 * ROUTES
 */

// AUTH
app.use("/api/auth", require("./routes/authRoutes"));

// FINTECH ONBOARDING (BVN / NIN + NIBSS validation)
app.use("/api/fintech", require("./routes/onboardingRoutes"));

// ACCOUNT
app.use("/api/account", require("./routes/accountRoutes"));

// TRANSACTIONS
app.use("/api/transaction", require("./routes/transactionRoutes"));

// ADMIN
app.use("/api/admin", require("./routes/adminRoutes"));

const errorHandler = require("./middleware/errorMiddleware");

app.use(errorHandler);

/**
 * HEALTH CHECK (FOR DEMO)
 */
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Digital Banking API is running"
  });
});

module.exports = app;