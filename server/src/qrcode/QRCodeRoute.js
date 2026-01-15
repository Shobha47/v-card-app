const express = require("express");
const router = express.Router();
const {
  upload,
  createQRCode,
  updateQRCode,
  getQRCode,
  createTeamQRCode,
  getTeamQRCode,
  updateTeamQRCode,
} = require("./QRCodeController");

// Route to create QR code
router.post("/create/:userId", upload.single("qrcode"), createQRCode);

router.post("/team/create/:cardId", upload.single("qrcode"), createTeamQRCode);

// Route to update QR code
router.put("/update/:userId", upload.single("qrcode"), updateQRCode);

router.put("/team/update/:cardId", upload.single("qrcode"), updateTeamQRCode);

router.get("/:userId", getQRCode);

router.get("/team/:cardId", getTeamQRCode);

module.exports = router;
