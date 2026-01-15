const express = require('express');
const { createAboutMe, updateAboutMe, getAboutMe } = require('./AboutMeController');
const router = express.Router();

// Route for creating AboutMe
router.post('/create', createAboutMe);

// Route for updating AboutMe
router.put('/update', updateAboutMe);

// Route for getting AboutMe
router.get('/:userId', getAboutMe);

module.exports = router;
