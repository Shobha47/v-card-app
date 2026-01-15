const express = require("express");
const router = express.Router();

const {
  createBusinessCard,
  getBusinessCardInfo,
  deleteBusinessCard,
  getBusinessCardUserInfo,
  updateBusinessUserInfo,
} = require("./BusinessCardController");

router.post("/create", createBusinessCard);

router.get("/:adminId", getBusinessCardInfo);

router.put("/update", updateBusinessUserInfo);

router.get("/user/:businessCardId", getBusinessCardUserInfo);

router.delete("/:businessCardId", deleteBusinessCard);

module.exports = router;
