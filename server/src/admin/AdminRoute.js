const express = require("express");
const router = express.Router();

const AdminController = require('./AdminController');
const Middlerware = require("../middlerware/MiddleWare");

router.get('/', Middlerware, AdminController.AdminDashboard);

module.exports = router;