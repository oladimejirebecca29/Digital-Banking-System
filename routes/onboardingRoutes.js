const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { onboardUser } = require("../controllers/onboardingController");

// PROTECTED ONBOARDING ROUTE
router.post("/onboard", auth, onboardUser);

module.exports = router;;