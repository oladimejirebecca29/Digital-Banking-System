const User = require("../models/User");
const response = require("../utils/response");
const nibssService = require("../services/nibssService");

const onboardUser = async (req, res) => {
  try {
    const { bvn, nin } = req.body;

    // =========================
    // VALIDATION CHECK
    // =========================
    if (!bvn && !nin) {
      return response(res, 400, "BVN or NIN is required");
    }

    // =========================
    // FIND USER
    // =========================
    const user = await User.findById(req.user.id);

    if (!user) {
      return response(res, 404, "User not found");
    }

    // =========================
    // BVN VALIDATION (EXTERNAL API)
    // =========================
    if (bvn) {
      const validBvn = await nibssService.validateBvn(bvn);

      const isValid =
        validBvn?.verified === true ||
        validBvn?.status === "valid";

      if (!validBvn || !isValid) {
        return response(res, 400, "BVN not verified with NIBSS");
      }

      user.bvn = bvn;
    }

    // =========================
    // NIN VALIDATION (EXTERNAL API)
    // =========================
    if (nin) {
      const validNin = await nibssService.validateNin(nin);

      const isValid =
        validNin?.verified === true ||
        validNin?.status === "valid";

      if (!validNin || !isValid) {
        return response(res, 400, "NIN not verified with NIBSS");
      }

      user.nin = nin;
    }

    // =========================
    // MARK USER AS VERIFIED
    // =========================
    user.isVerified = true;

    await user.save();

    return response(res, 200, "User onboarded successfully", user);

  } catch (err) {
    return response(res, 500, err.message);
  }                                 
};

module.exports = { onboardUser };