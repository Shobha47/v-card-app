const express = require("express");
const router = express.Router();
const {
  getPublicData,
  getPublicVcfData,
  getPublicAdminData,
  getPublicAdminVcfData,
} = require("./PublicDataController");

//get Public data
router.get("/:username", getPublicData);

router.post("/admin/:username", getPublicAdminData);
router.get("/download-vcf/:username", getPublicVcfData);

router.get("/download-vcf/admin/:companyName/:username", getPublicAdminVcfData);

module.exports = router;
