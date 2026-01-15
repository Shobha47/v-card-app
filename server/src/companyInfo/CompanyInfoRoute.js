const express = require("express");
const router = express.Router();

const { upload, createCompanyInfo, getCompanyInfo, updateCompanyInfo} = require('./CompanyInfoController');

router.post('/create', upload.single('companyLogo'), createCompanyInfo);

router.put('/update', upload.single('companyLogo'), updateCompanyInfo);

router.get('/:adminId', getCompanyInfo);

module.exports = router