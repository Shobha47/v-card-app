const express = require("express");
const router = express.Router();
const { verifyPhone } = require('./PhoneVerifyController');

router.post("/", verifyPhone);

module.exports = router;
