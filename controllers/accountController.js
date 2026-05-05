const Account = require("../models/Account");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateAccountNumber = require("../utils/generateAccountNumber");

/**
 * CREATE ACCOUNT
 */
const createAccount = async (req, res) => {
  try {
    const { pin } = req.body;

    if (!pin) {
      return res.status(400).json({ msg: "PIN is required" });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    if (!user.isVerified) {
      return res.status(400).json({ msg: "User not verified" });
    }

    const existing = await Account.findOne({ user: user._id });

    if (existing) {
      return res.status(400).json({ msg: "Account already exists" });
    }

    const hashedPin = await bcrypt.hash(pin, 10);

    const account = await Account.create({
      user: user._id,
      accountNumber: generateAccountNumber(),
      balance: 15000,
      pin: hashedPin
    });

    return res.json({
      success: true,
      message: "Account created successfully",
      data: account
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
      data: null
    });
  }
};

/**
 * GET BALANCE
 */
const getBalance = async (req, res) => {
  try {
    const { accountNumber } = req.params;

    const account = await Account.findOne({ accountNumber });

    if (!account) {
      return res.status(404).json({
        success: false,
        message: "Account not found",
        data: null
      });
    }

    return res.json({
      success: true,
      message: "Balance fetched successfully",
      data: {
        accountNumber: account.accountNumber,
        balance: account.balance
      }
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
      data: null
    });
  }
};

/**
 * GET ALL ACCOUNTS (optional but good for admin/demo)
 */
const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find().populate("user");

    return res.json({
      success: true,
      message: "Accounts fetched successfully",
      data: accounts
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
      data: null
    });
  }
};

/**
 * NAME ENQUIRY
 */
const nameEnquiry = async (req, res) => {
  try {
    const { accountNumber } = req.params;

    const account = await Account.findOne({ accountNumber }).populate("user");

    if (!account) {
      return res.status(404).json({
        success: false,
        message: "Account not found",
        data: null
      });
    }

    return res.json({
      success: true,
      message: "Name enquiry successful",
      data: {
        accountNumber: account.accountNumber,
        accountName: account.user.name || account.user.fullName
      }
    });

    const nameEnquiry = async (req, res) => {
  try {
    const { accountNumber } = req.params;

    if (!accountNumber) {
      return res.status(400).json({ msg: "Account number required" });
    }

    const account = await Account.findOne({ accountNumber }).populate("user");

    if (!account) {
      return res.status(404).json({ msg: "Account not found" });
    }

    res.json({
      accountNumber: account.accountNumber,
      name: account.user.name || account.user.email
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
      data: null
    });
  }
};

module.exports = {
  createAccount,
  getBalance,
  getAccounts,
  nameEnquiry
};