const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const {
  createAccount,
  getAccounts,
  getBalance,
  nameEnquiry
} = require("../controllers/accountController");

// routes
router.post("/create", auth, createAccount);

router.get("/", auth, getAccounts);

router.get("/balance/:accountNumber", auth, getBalance);

router.get("/name-enquiry/:accountNumber", auth, nameEnquiry);

module.exports = router;