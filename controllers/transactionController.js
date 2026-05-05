const Account = require("../models/Account");
const Transaction = require("../models/Transaction");
const generateReference = require("../utils/generateReference");
const response = require("../utils/response");
const bcrypt = require("bcryptjs");
const Joi = require("joi");

const externalService = require("../services/externalTransferService");

// ============================
// TRANSFER MONEY (INTERNAL + EXTERNAL)
// ============================
const transfer = async (req, res) => {
  try {
    const { fromAccount, toAccount, amount, pin, bankCode, bankName } = req.body;

    // =========================
    // VALIDATION
    // =========================
    const schema = Joi.object({
      fromAccount: Joi.string().required(),
      toAccount: Joi.string().required(),
      amount: Joi.number().positive().required(),
      pin: Joi.string().required(),
      bankCode: Joi.string().allow("", null),
      bankName: Joi.string().allow("", null),
    });

    const { error } = schema.validate(req.body);
    if (error) {
      return response(res, 400, error.details[0].message);
    }

    const transferAmount = parseFloat(amount);
    if (isNaN(transferAmount)) {
      return response(res, 400, "Invalid amount");
    }

    const fee = 50;
    const totalDebit = transferAmount + fee;

    const isInternal = !bankCode || bankCode === "999";

    // =========================
    // FIND SENDER
    // =========================
    const sender = await Account.findOne({ accountNumber: fromAccount });

    if (!sender) {
      return response(res, 404, "Sender account not found");
    }

    if (sender.user.toString() !== req.user.id) {
      return response(res, 403, "Unauthorized account access");
    }

    // =========================
    // PIN CHECK
    // =========================
    const isMatch = await bcrypt.compare(pin, sender.pin);
    if (!isMatch) {
      return response(res, 400, "Invalid PIN");
    }

    if (sender.balance < totalDebit) {
      return response(res, 400, "Insufficient balance (including fee)");
    }

    // =========================
    // INTERNAL TRANSFER
    // =========================
    if (isInternal) {
      const receiver = await Account.findOne({ accountNumber: toAccount });

      if (!receiver) {
        return response(res, 404, "Receiver account not found");
      }

      if (sender.accountNumber === toAccount) {
        return response(res, 400, "Cannot transfer to yourself");
      }

      sender.balance -= totalDebit;
      receiver.balance += transferAmount;

      await sender.save();
      await receiver.save();

      const transaction = await Transaction.create({
        from: sender.accountNumber,
        to: receiver.accountNumber,
        amount: transferAmount,
        fee,
        bankName: "Internal Bank",
        type: "transfer",
        reference: generateReference(),
        status: "success",
      });

      return response(res, 200, "Internal transfer successful", transaction);
    }

    // =========================
    // EXTERNAL TRANSFER
    // =========================
    if (!bankCode) {
      return response(res, 400, "bankCode is required for external transfer");
    }

    const external = await externalService.sendToExternalBank(
      toAccount,
      bankCode,
      transferAmount,
      sender.accountNumber
    );

    if (!external || !external.success) {
      return response(res, 400, external.message || "External transfer failed");
    }

    // Deduct only after success
    sender.balance -= totalDebit;
    await sender.save();

    const transaction = await Transaction.create({
      from: sender.accountNumber,
      to: toAccount,
      amount: transferAmount,
      fee,
      bankName: bankName || "External Bank",
      type: "external-transfer",
      reference: external.reference || "EXT-" + Date.now(),
      status: "success",
    });

    return response(res, 200, "External transfer successful", transaction);

  } catch (err) {
    console.error("🔥 TRANSFER ERROR:", err);
    return response(res, 500, err.message);
  }
};

// ============================
// TRANSACTION HISTORY
// ============================
const history = async (req, res) => {
  try {
    const account = await Account.findOne({ user: req.user.id });

    if (!account) {
      return response(res, 404, "Account not found");
    }

    const page = parseInt(req.query.page) || 1;
    const limit = 10;

    const transactions = await Transaction.find({
      $or: [
        { from: account.accountNumber },
        { to: account.accountNumber },
      ],
    })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    return response(res, 200, "Transaction history", {
      page,
      limit,
      data: transactions,
    });

  } catch (err) {
    return response(res, 500, err.message);
  }
};

// ============================
// NAME ENQUIRY
// ============================
const nameEnquiry = async (req, res) => {
  try {
    const { accountNumber } = req.body;

    if (!accountNumber) {
      return response(res, 400, "Account number required");
    }

    const account = await Account.findOne({ accountNumber }).populate(
      "user",
      "name email"
    );

    if (!account) {
      return response(res, 404, "Account not found");
    }

    return response(res, 200, "Account found", {
      accountNumber: account.accountNumber,
      name: account.user.name || account.user.email,
    });

  } catch (err) {
    return response(res, 500, err.message);
  }
};

// ============================
// GET TRANSACTION BY REFERENCE
// ============================
const getTransactionByRef = async (req, res) => {
  try {
    const { ref } = req.params;

    const transaction = await Transaction.findOne({ reference: ref });

    if (!transaction) {
      return response(res, 404, "Transaction not found");
    }

    return response(res, 200, "Transaction found", transaction);

  } catch (err) {
    return response(res, 500, err.message);
  }
};

// ============================
// EXPORTS
// ============================
module.exports = {
  transfer,
  history,
  nameEnquiry,
  getTransactionByRef,
};