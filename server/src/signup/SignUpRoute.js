const express = require("express");
const router = express.Router();

const { SignUp, emailVerification } = require('./SignUpController');

// Fix the route path if needed, here it's `/signup/shipment`
router.post("/", SignUp);
router.get("/verify-email", emailVerification);

module.exports = router;
