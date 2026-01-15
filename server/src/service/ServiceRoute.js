const express = require("express");
const router = express.Router();

const {
  createService,
  getService,
  updateService,
  getTeamService,
  createTeamService,
  updateTeamService,
} = require("./ServiceController");

router.post("/create", createService);

router.post("/team/create", createTeamService);

router.put("/update", updateService);

router.put("/team/update", updateTeamService);

router.get("/:userId", getService);

router.get("/team/:cardId", getTeamService);

module.exports = router;
