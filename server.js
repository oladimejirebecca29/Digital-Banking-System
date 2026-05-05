require("dotenv").config();
const app = require("./app");
const connectDB = require("./configs/database");

// 1. Connect database first
connectDB();

// 2. Start server after DB connection
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});