const express = require("express");
const router = express.Router();
const {
  createOrder,
  getPayment,
  getPaymentDetails,
  getInvoiceDownload,
} = require("./PaymentController");

router.post("/order", createOrder);

router.post("/:paymentId", getPayment);

router.get("/:Id", getPaymentDetails);

router.get("/invoice-download/:paymentId", getInvoiceDownload);

module.exports = router;
