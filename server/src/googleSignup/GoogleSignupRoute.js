const express = require("express")
const router = express.Router()

const GoogleSignupController = require('./GoogleSignupController');

router.post('/', GoogleSignupController.GoogleSignUp);


module.exports = router;