const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  transfer,
  history,
  nameEnquiry,
  getTransactionByRef
} = require("../controllers/transactionController");


// ============================
// TRANSFER MONEY
// ============================
router.post("/transfer", auth, transfer);


// ============================
// TRANSACTION HISTORY
// ============================
router.get("/history", auth, history);


// ============================
// NAME ENQUIRY
// ============================
router.post("/name-enquiry", auth, nameEnquiry);


// ============================
// GET TRANSACTION BY REFERENCE
// ============================
router.get("/reference/:ref", auth, getTransactionByRef);


module.exports = router;