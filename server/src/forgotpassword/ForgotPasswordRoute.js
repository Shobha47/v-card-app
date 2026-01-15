const express = require("express");
const router = express.Router();

const ForgotPasswordController = require("./ForgotPasswordController");

router.post("/forgot-password", ForgotPasswordController.ForgotPass);
router.post("/reset-password", ForgotPasswordController.ResetPassword);
router.post("/change-password", ForgotPasswordController.ChangePassword);

module.exports = router;
