const User = require("../models/User");
const Account = require("../models/Account");
const Transaction = require("../models/Transaction");
const response = require("../utils/response");

const getStats = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const accounts = await Account.countDocuments();
    const transactions = await Transaction.countDocuments();

  return response(res, 200, "Stats fetched successfully", {
  users,
  accounts,
  transactions
});
  } catch (err) {
    return response(res, 500, err.message);
  }
};

module.exports = { getStats };