const express = require("express")
const router = express.Router()

const SignInController = require('./SignInController');

router.post('/', SignInController.SignIn);
router.post('/checkUser', SignInController.checkUser);


module.exports = router;