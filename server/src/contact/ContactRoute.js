// contactRoutes.js
const express = require("express");
const router = express.Router();
const {
  createContact,
  updateContact,
  getContactById,
  createTeamContact,
  getTeamContactById,
  updateTeamContact,
} = require("./ContactController");

// Route for creating Contact
router.post("/create", createContact);

router.post("/team/create", createTeamContact);

// Route for updating Contact
router.put("/update", updateContact);

router.put("/team/update", updateTeamContact);

// Route for getting Contact by ID
router.get("/:userId", getContactById);

router.get("/team/:cardId", getTeamContactById);

module.exports = router;
