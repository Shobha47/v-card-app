const express = require("express");
const router = express.Router();
const {
  upload,
  createProfile,
  updateProfile,
  getProfile,
  createTeamProfile,
  uploadTeam,
  updateTeamProfile,
  getTeamProfile,
} = require("./ProfileController");

// Route to create QR code
router.post("/create/:userId", upload, createProfile);

router.post(
  "/team/create/:cardId",
  uploadTeam.single("profilepicture"),
  createTeamProfile
);

// Route to update QR code
router.put("/update/:userId", upload, updateProfile);

router.put(
  "/team/update/:cardId",
  uploadTeam.single("profilepicture"),
  (req, res, next) => {
    console.log("✅ Route Hit: /team/update/:cardId");
    next();
  },
  updateTeamProfile
);

console.log("Team Profile Picute Check Pass");

router.get("/:userId", getProfile);

router.get("/team/:cardId", getTeamProfile);

module.exports = router;
