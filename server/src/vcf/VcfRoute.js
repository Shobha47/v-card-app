const express = require("express");
const router = express.Router();
const {
  createVcf,
  getVcf,
  createTeamVcf,
  getTeamVcf,
} = require("./VcfController");

// Route to create QR code
router.post("/create/:userId", createVcf);

router.post("/team/create", createTeamVcf);
console.log("Vcf Route Chaeck Pass");

//Download Vcf
router.get("/:userId", getVcf);

router.get("/team/:cardId", getTeamVcf);

module.exports = router;
