const express = require("express");
const router = express.Router();

const UserController = require('./UserController');
const Middlerware = require("../middlerware/MiddleWare");

router.get('/', Middlerware, UserController.UserDashboard);

module.exports = router;