const express = require("express");
const router = express.Router();

const { AdminSignUp,  emailVerification} = require("./AdminSignUpController");

// Fix the route path if needed, here it's `/signup/shipment`
router.post("/", AdminSignUp);
router.get("/verify-email", emailVerification);

module.exports = router;
