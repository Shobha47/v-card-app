const { v4: uuidv4 } = require("uuid");
const Razorpay = require("razorpay");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
require("dotenv").config(); // Load environment variables at the start of the file
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

const generateInvoice = async (paymentDetails, userDetails) => {
  const doc = new PDFDocument();
  const invoicePath = path.join(
    __dirname,
    `invoices/invoice_${paymentDetails.id}.pdf`
  );

  console.log("Get Pad Creation Data", paymentDetails, userDetails);

  // Ensure invoice directory exists
  if (!fs.existsSync(path.join(__dirname, "invoices"))) {
    fs.mkdirSync(path.join(__dirname, "invoices"));
  }

  doc.pipe(fs.createWriteStream(invoicePath));

  // **Header**
  doc
    //.image("", 50, 45, { width: 50 })
    .fillColor("#444444")
    .fontSize(20)
    .text("ACME Inc.", 110, 57)
    .fontSize(10)
    .text("123 Main Street", 200, 65, { align: "right" })
    .text("New York, NY, 10025", 200, 80, { align: "right" })
    .moveDown();

  // **Invoice Details**
  const customerInformationTop = 200;

  doc.fillColor("#444444").fontSize(20).text("Invoice", 50, 160);

  doc
    .fontSize(10)
    .text("Invoice Number:", 50, customerInformationTop)
    .font("Helvetica-Bold")
    .text(paymentDetails.id, 150, customerInformationTop)
    .font("Helvetica")
    .text("Invoice Date:", 50, customerInformationTop + 15)
    .text(formatDate(new Date()), 150, customerInformationTop + 15)
    .text("Balance Due:", 50, customerInformationTop + 30)
    .text(
      formatCurrency(paymentDetails.amount - paymentDetails.amount),
      150,
      customerInformationTop + 30
    )
    .font("Helvetica-Bold")
    .text(paymentDetails.method, 300, customerInformationTop)
    .font("Helvetica")
    .text(paymentDetails.description, 300, customerInformationTop + 15)
    .text(
      `${paymentDetails.method}, ${paymentDetails.method}, ${paymentDetails.method}`,
      300,
      customerInformationTop + 30
    )
    .moveDown();

  // doc
  //   .fontSize(10)
  //   .text(c1, 50, y)
  //   .text(c2, 150, y)
  //   .text(c3, 280, y, { width: 90, align: "right" })
  //   .text(c4, 370, y, { width: 90, align: "right" })
  //   .text(c5, 0, y, { align: "right" });

  // **Footer**
  doc
    .fontSize(10)
    .text(
      "Payment is due within 15 days. Thank you for your business.",
      50,
      780,
      { align: "center", width: 500 }
    );

  doc.end();

  return invoicePath;
};

function formatDate(date) {
  return date.toISOString().split("T")[0]; // Formats as YYYY-MM-DD
}

function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`; // Formats as "$100.00"
}

const createOrder = async (req, res) => {
  const { email, amount, currency } = req.body;

  try {
    // // Find the user based on the email provided
    // const user = await prisma.user.findUnique({
    //     where: { email: email },
    // });

    // Check if the email belongs to User or Admin
    let userInfo,
      userType,
      userId = null,
      adminId = null;

    // First try to find user
    userInfo = await prisma.user.findUnique({ where: { email: email } });
    if (userInfo) {
      userType = "user"; // Set the type to user if found
      userId = userInfo.id;
    }

    // If not found, check if it's an admin
    if (!userInfo) {
      userInfo = await prisma.Admin.findUnique({ where: { email: email } });
      if (userInfo) {
        userType = "admin"; // Set the type to admin if found
        adminId = userInfo.id;
      }
    }

    console.log("UserType", userType);
    console.log("UserType", userId, adminId);

    // If user not found, return a 404 response
    if (!userInfo) {
      return res.status(404).json({ message: "User not found" });
    }

    console.log("Payment Userinfo", userInfo);

    // if (userInfo.paymentStatus === "completed") {
    //   const existingPayment = await prisma.payment.findFirst({
    //     where: {
    //       OR: [{ userId: userId }, { adminId: adminId }],
    //     },
    //     select: { subscriptionEndDate: true },
    //   });

    //   console.log("Subscription data", existingPayment);

    //   if (new Date(existingPayment.subscriptionEndDate) > new Date()) {
    //     const daysLeft = Math.ceil(
    //       (new Date(existingPayment.subscriptionEndDate) - new Date()) /
    //         (1000 * 60 * 60 * 24)
    //     );
    //     console.log("Days Left", daysLeft);
    //     if (daysLeft > 30) {
    //       // Prevent order creation only if subscription has more than 30 days left
    //       return res
    //         .status(403)
    //         .json({ message: "Subscription still active!" });
    //     }
    //   }
    // }

    // Check if the user has an existing payment
    // const existingPayment = await prisma.payment.findFirst({
    //   where: {
    //     OR: [{ userId: userInfo.id }, { adminId: userInfo.id }],
    //   },
    //   select: { subscriptionEndDate: true, id: true },
    // });

    //Find the Most Recent Payment subscription End date
    const existingPayment = await prisma.payment.findFirst({
      where: {
        OR: [{ userId: userInfo.id }, { adminId: userInfo.id }],
      },
      orderBy: {
        subscriptionEndDate: "desc", // Sort by latest subscription end date
      },
      select: { subscriptionEndDate: true, id: true },
    });

    console.log("Subscription data", existingPayment);

    // If there's an existing payment, check if the subscription has ended
    if (existingPayment) {
      const subscriptionEndDate = new Date(existingPayment.subscriptionEndDate);
      const currentDate = new Date();

      // If subscription is still active, reject the request
      if (subscriptionEndDate > currentDate) {
        const daysLeft = Math.ceil(
          (subscriptionEndDate - currentDate) / (1000 * 60 * 60 * 24)
        );
        console.log("Days Left", daysLeft);
        return res.status(403).json({
          message: `Subscription still active!`,
        });
      }
    }

    // If subscription has ended or no existing payment, proceed with creating a new order

    // Razorpay order creation
    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const uniqueReceiptId = `order_${Date.now()}`;
    const options = {
      amount: amount, // Amount in smallest unit, like paise or cents
      currency: currency, // Currency code (e.g., INR, USD)
      receipt: uniqueReceiptId, // Unique receipt ID for the order
      payment_capture: 1, // Set to 1 to automatically capture payments
    };

    console.log("ORDER DETAILS", options);

    const response = await instance.orders.create(options);

    // Upsert the payment information in the Payment table

    const oneYearFromNow = new Date();
    oneYearFromNow.setFullYear(oneYearFromNow.getFullYear() + 1);

    console.log("New Subscription date", oneYearFromNow);

    // const payment = await prisma.payment.upsert({
    //     where: { userId: user.id },
    //     update: {
    //         amount: amount / 100,
    //         currency: currency,
    //         status: 'unpaid',
    //         razorpayOrderId: response.id,
    //         subscriptionEndDate: oneYearFromNow,
    //     },
    //     create: {
    //         userId: user.id,
    //         amount: amount / 100,
    //         currency: currency,
    //         status: 'unpaid',
    //         razorpayOrderId: response.id,
    //         subscriptionEndDate: oneYearFromNow,
    //     },
    // });

    // Upsert payment information based on user type
    // const payment = await prisma.payment.upsert({
    //     where: userId ? { userId } : { adminId },
    //     update: {
    //         amount: amount,
    //         currency: currency,
    //         status: 'unpaid',
    //         razorpayOrderId: response.id,
    //         subscriptionEndDate: oneYearFromNow,
    //     },
    //     create: {
    //         userId: userId || undefined,
    //         adminId: adminId || undefined,
    //         amount: amount,
    //         currency: currency,
    //         status: 'unpaid',
    //         razorpayOrderId: response.id,
    //         subscriptionEndDate: oneYearFromNow,
    //     },
    // });

    let payment;

    // if (userType === "user") {
    //   payment = await prisma.payment.upsert({
    //     where: { userId: userId || -1 }, // Ensures a valid `where` condition
    //     update: {
    //       amount,
    //       currency,
    //       status: "unpaid",
    //       razorpayOrderId: response.id,
    //       subscriptionEndDate: oneYearFromNow,
    //     },
    //     create: {
    //       userId: userId, // Ensuring userId exists
    //       amount,
    //       currency,
    //       status: "unpaid",
    //       razorpayOrderId: response.id,
    //       subscriptionEndDate: oneYearFromNow,
    //     },
    //   });
    // } else if (userType === "admin") {
    //   payment = await prisma.payment.upsert({
    //     where: { adminId: adminId || -1 }, // Ensures a valid `where` condition
    //     update: {
    //       amount,
    //       currency,
    //       status: "unpaid",
    //       razorpayOrderId: response.id,
    //       subscriptionEndDate: oneYearFromNow,
    //     },
    //     create: {
    //       adminId: adminId, // Ensuring adminId exists
    //       amount,
    //       currency,
    //       status: "unpaid",
    //       razorpayOrderId: response.id,
    //       subscriptionEndDate: oneYearFromNow,
    //     },
    //   });
    // }

    console.log("CreateNew Payment order!!!!!!");

    if (userType === "user") {
      payment = await prisma.payment.create({
        data: {
          userId: userInfo.id, // Ensure userId exists
          amount,
          currency,
          status: "unpaid",
          razorpayOrderId: response.id,
          subscriptionEndDate: oneYearFromNow,
        },
      });
    } else if (userType === "admin") {
      payment = await prisma.payment.create({
        data: {
          adminId: userInfo.id, // Ensure adminId exists
          amount,
          currency,
          status: "unpaid",
          razorpayOrderId: response.id,
          subscriptionEndDate: oneYearFromNow,
        },
      });
    }

    // Respond with Razorpay order details
    console.log("Payment Resp", payment);
    res.json({
      order_id: response.id,
      currency: response.currency,
      amount: response.amount,
    });
  } catch (err) {
    // Handle Prisma Unique Constraint Error (P2002)
    if (err.code === "P2002") {
      res.status(400).json({ message: "Order already exists for this user." });
    } else {
      console.error("Error creating Razorpay order:", err);
      res.status(500).send("Not able to create order. Please try again!");
    }
  }
};

// const createOrder = async (req, res) => {
//   const { email, amount, currency } = req.body;

//   try {
//     // Check if the email belongs to User or Admin
//     let userInfo,
//       userType,
//       userId = null,
//       adminId = null;

//     // First try to find user
//     userInfo = await prisma.user.findUnique({ where: { email: email } });
//     if (userInfo) {
//       userType = "user"; // Set the type to user if found
//       userId = userInfo.id;
//     }

//     // If not found, check if it's an admin
//     if (!userInfo) {
//       userInfo = await prisma.admin.findUnique({ where: { email: email } });
//       if (userInfo) {
//         userType = "admin"; // Set the type to admin if found
//         adminId = userInfo.id;
//       }
//     }

//     console.log("UserType payment", userType);
//     console.log("UserType", userId, adminId);

//     // If user not found, return a 404 response
//     if (!userInfo) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     console.log("Payment Userinfo", userInfo);

//     // Check if the user has an existing payment
//     const existingPayment = await prisma.payment.findFirst({
//       where: {
//         OR: [{ userId: userId }, { adminId: adminId }],
//       },
//       select: { subscriptionEndDate: true },
//     });

//     console.log("Subscription data", existingPayment);

//     // If there's an existing payment, check if the subscription has ended
//     if (existingPayment) {
//       const subscriptionEndDate = new Date(existingPayment.subscriptionEndDate);
//       const currentDate = new Date();

//       // If subscription is still active, reject the request
//       if (subscriptionEndDate > currentDate) {
//         const daysLeft = Math.ceil(
//           (subscriptionEndDate - currentDate) / (1000 * 60 * 60 * 24)
//         );
//         console.log("Days Left", daysLeft);
//         return res.status(403).json({
//           message: `Subscription still active! ${daysLeft} days remaining.`,
//         });
//       }
//     }

//     // If subscription has ended or no existing payment, proceed with creating a new order

//     // Razorpay order creation
//     const instance = new Razorpay({
//       key_id: process.env.RAZORPAY_KEY_ID,
//       key_secret: process.env.RAZORPAY_KEY_SECRET,
//     });

//     const uniqueReceiptId = `order_${Date.now()}`;
//     const options = {
//       amount: amount, // Amount in smallest unit, like paise or cents
//       currency: currency, // Currency code (e.g., INR, USD)
//       receipt: uniqueReceiptId, // Unique receipt ID for the order
//       payment_capture: 1, // Set to 1 to automatically capture payments
//     };

//     const response = await instance.orders.create(options);

//     // Calculate the new subscription end date (1 year from now)
//     const oneYearFromNow = new Date();
//     oneYearFromNow.setFullYear(oneYearFromNow.getFullYear() + 1);

//     // Create a new payment entry
//     let payment;

//     if (userType === "user") {
//       payment = await prisma.payment.create({
//         data: {
//           userId: userId, // Ensure userId exists
//           amount,
//           currency,
//           status: "unpaid",
//           razorpayOrderId: response.id,
//           subscriptionEndDate: oneYearFromNow,
//         },
//       });
//     } else if (userType === "admin") {
//       payment = await prisma.payment.create({
//         data: {
//           adminId: adminId, // Ensure adminId exists
//           amount,
//           currency,
//           status: "unpaid",
//           razorpayOrderId: response.id,
//           subscriptionEndDate: oneYearFromNow,
//         },
//       });
//     }

//     // Respond with Razorpay order details
//     console.log("Payment Resp", payment);
//     res.json({
//       order_id: response.id,
//       currency: response.currency,
//       amount: response.amount,
//     });
//   } catch (err) {
//     console.error("Error creating Razorpay order:", err);
//     res.status(500).send("Not able to create order. Please try again!");
//   }
// };

const getPayment = async (req, res) => {
  console.log("Get Till Here!");
  const { paymentId } = req.params;
  const { razorpay_order_id, razorpay_signature } = req.body;

  console.log("Body", req.body);

  const instance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

  console.log("PaymentId", paymentId);
  console.log("OrdetId", razorpay_order_id);
  console.log("Signature", razorpay_signature);

  // Step 1: Generate the signature
  const generated_signature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(razorpay_order_id + "|" + paymentId)
    .digest("hex");

  console.log("GeneratedSignature", generated_signature);
  console.log("Signature", razorpay_signature);

  // Step 2: Verify the signature
  if (generated_signature === razorpay_signature) {
    try {
      // Fetch the payment details
      const payment = await instance.payments.fetch(paymentId);

      console.log("Payment", payment);
      console.log("Payment Status", payment.status);
      console.log("Payment Id", payment.id);

      // Check if the payment is successful
      if (payment.status === "captured") {
        const invoice = await instance.invoices.create({
          type: "invoice",
          customer: {
            email: payment?.email || "customer@example.com",
            contact: payment?.contact || "+919876543210",
          },
          line_items: [
            {
              name: "Subscription Payment",
              amount: payment.amount, // Ensure it's in the smallest unit (e.g., paise for INR)
              currency: payment.currency,
              quantity: 1,
            },
          ],
          currency: payment.currency,
          expire_by: Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60, // Expires in 7 days
          sms_notify: 1,
          email_notify: 1,
          partial_payment: false,
        });

        console.log("Invoice Created:", invoice);

        // Step 1: Fetch the payment record from the database by razorpayPaymentId
        const existingPayment = await prisma.payment.findUnique({
          where: { razorpayOrderId: razorpay_order_id }, // change name to razorpayOrderId in Scheme.
        });

        if (!existingPayment) {
          return res
            .status(404)
            .json({ message: "Payment not found in the database" });
        }
        const getNewPaymentDate = new Date();
        console.log("Date", getNewPaymentDate);
        console.log("Existing Payment Details", existingPayment);

        // const newSubscriptionEndDate = new Date(existingPayment.subscriptionEndDate || new Date());
        // newSubscriptionEndDate.setFullYear(newSubscriptionEndDate.getFullYear() + 1);

        const newSubscriptionEndDate = existingPayment.subscriptionEndDate
          ? new Date(existingPayment.subscriptionEndDate)
          : getNewPaymentDate;

        console.log(
          "existingPayment.subscriptionEndDate",
          existingPayment.subscriptionEndDate
        );
        console.log("Subscription date", newSubscriptionEndDate);

        if (newSubscriptionEndDate < new Date()) {
          // If the subscription has expired, start from today
          newSubscriptionEndDate.setTime(new Date().getTime());
        }

        //newSubscriptionEndDate.setFullYear(newSubscriptionEndDate.getFullYear() + 1);

        newSubscriptionEndDate.setFullYear(
          newSubscriptionEndDate.getFullYear() +
            (newSubscriptionEndDate < new Date() ? 1 : 0)
        );

        console.log(
          "Subscription date after adding 1 year",
          newSubscriptionEndDate
        );

        // Step 2: Update payment status to 'completed' in the database
        const newPayment = await prisma.payment.update({
          where: { id: existingPayment.id }, // Use the unique `id` field here
          data: {
            status: "completed",
            razorpayPaymentId: payment.id,
            createdAt: getNewPaymentDate,
            subscriptionEndDate: newSubscriptionEndDate,
          },
        });

        let updatedUser;

        console.log("New Payment line 278", newPayment);
        console.log("New Payment line 279", newPayment.userId);

        // Update the User's paymentStatus to 'completed'
        // const updatedUser = await prisma.user.update({
        //     where: { id: newPayment.userId }, // Using userId from the payment object
        //     data: {
        //         paymentStatus: 'completed', // Update the user's payment status
        //         paymentId: payment.id
        //     }
        // });

        const info = await transporter.sendMail({
          from: '"Maddison Foo Koch 👻" <heyaai.com@gmail.com>',
          to: "bar@example.com, developer@webtechneeq.com, wt.kraheja2024@gmail.com",
          subject: "V-Card Payment",
          text: "Payment Successful",
          html: `
                            <div style="background-color:#f7fafc; padding:20px; font-family:Arial, sans-serif;">
                                <div style="background-color:#fff; padding:20px; max-width:600px; margin:0 auto; border-radius:8px; box-shadow:0 2px 8px rgba(0,0,0,0.1); text-align:center;">
                                <!-- Icon -->
                                <div style="margin-bottom:16px;">
                                    <svg viewBox="0 0 24 24" width="64" height="64" style="color:#38a169; display:block; margin:0 auto;">
                                    <path fill="currentColor" 
                                        d="M12,0A12,12,0,1,0,24,12,12.014,12.014,0,0,0,12,0Zm6.927,8.2-6.845,9.289a1.011,1.011,0,0,1-1.43.188L5.764,13.769a1,1,0,1,1,1.25-1.562l4.076,3.261,6.227-8.451A1,1,0,1,1,18.927,8.2Z">
                                    </path>
                                    </svg>
                                </div>

                                <!-- Title -->
                                <h3 style="font-size:24px; color:#2d3748; margin-bottom:8px; font-weight:600;">Payment Done!</h3>
                                
                                <!-- Body Text -->
                                <p style="color:#4a5568; font-size:16px; line-height:1.5; margin-bottom:16px;">
                                    Thank you for completing your secure online payment.
                                </p>
                                <p style="color:#4a5568; font-size:16px; margin-bottom:32px;">
                                    Have a great day!
                                </p>

                                <!-- Button -->
                                <div style="text-align:center;">
                                    <a href="#" style="background-color:#5a67d8; color:#fff; padding:12px 24px; text-decoration:none; font-size:16px; font-weight:bold; border-radius:4px; display:inline-block;">
                                    GO BACK
                                    </a>
                                </div>
                                </div>
                            </div>
                            `,
        });

        const invoicePath = await generateInvoice(payment, updatedUser);

        const infoNew = await transporter.sendMail({
          from: '"Maddison Foo Koch 👻" <heyaai.com@gmail.com>',
          to: "bar@example.com, developer@webtechneeq.com, wt.kraheja2024@gmail.com",
          subject: "V-Card Payment & Invoice",
          text: "Payment Successful. Please find your invoice attached.",
          html: `<div style="background-color:#f7fafc; padding:20px; font-family:Arial, sans-serif;">
                    <div style="background-color:#fff; padding:20px; max-width:600px; margin:0 auto; border-radius:8px; box-shadow:0 2px 8px rgba(0,0,0,0.1); text-align:center;">

                      <!-- Icon -->
                      <div style="margin-bottom:16px;">
                        <svg viewBox="0 0 24 24" width="64" height="64" style="color:#38a169; display:block; margin:0 auto;">
                          <path fill="currentColor"
                            d="M12,0A12,12,0,1,0,24,12,12.014,12.014,0,0,0,12,0Zm6.927,8.2-6.845,9.289a1.011,1.011,0,0,1-1.43.188L5.764,13.769a1,1,0,1,1,1.25-1.562l4.076,3.261,6.227-8.451A1,1,0,1,1,18.927,8.2Z">
                          </path>
                        </svg>
                      </div>

                      <!-- Title -->
                      <h3 style="font-size:24px; color:#2d3748; margin-bottom:8px; font-weight:600;">Invoice Generated Successfully!</h3>

                      <!-- Payment Confirmation Text -->
                      <p style="color:#4a5568; font-size:16px; line-height:1.5; margin-bottom:16px;">
                        Thank you for your payment. Please find your invoice details below.
                      </p>

                      <!-- Invoice Details -->
                      <div style="text-align:left; margin-bottom:24px;">
                        <p style="color:#2d3748; font-weight:bold; font-size:16px;">Invoice No: <span style="font-weight:normal;">#INV123456</span></p>
                        <p style="color:#2d3748; font-weight:bold; font-size:16px;">Date: <span style="font-weight:normal;">September 21, 2024</span></p>
                      </div>

                      <!-- Itemized Table -->
                      <table style="width:100%; border-collapse:collapse; margin-bottom:24px;">
                        <thead>
                          <tr>
                            <th style="border-bottom:1px solid #e2e8f0; padding:8px; text-align:left; color:#4a5568;">Item</th>
                            <th style="border-bottom:1px solid #e2e8f0; padding:8px; text-align:center; color:#4a5568;">Qty</th>
                            <th style="border-bottom:1px solid #e2e8f0; padding:8px; text-align:right; color:#4a5568;">Price</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td style="padding:8px; color:#2d3748;">Product A</td>
                            <td style="padding:8px; text-align:center; color:#2d3748;">2</td>
                            <td style="padding:8px; text-align:right; color:#2d3748;">$50.00</td>
                          </tr>
                          <tr>
                            <td style="padding:8px; color:#2d3748;">Product B</td>
                            <td style="padding:8px; text-align:center; color:#2d3748;">1</td>
                            <td style="padding:8px; text-align:right; color:#2d3748;">$100.00</td>
                          </tr>
                        </tbody>
                        <tfoot>
                          <tr>
                            <td colspan="2" style="padding:8px; text-align:right; font-weight:bold; color:#2d3748;">Total:</td>
                            <td style="padding:8px; text-align:right; font-weight:bold; color:#2d3748;">$200.00</td>
                          </tr>
                        </tfoot>
                      </table>

                      <!-- Notes Section -->
                      <p style="color:#4a5568; font-size:14px; margin-bottom:24px;">
                        If you have any questions about this invoice, please contact support@example.com.
                      </p>

                      <!-- Download Invoice Button -->
                      <div style="text-align:center;">
                        <a href="https://example.com/download-invoice/INV123456" 
                          style="background-color:#5a67d8; color:#fff; padding:12px 24px; text-decoration:none; font-size:16px; font-weight:bold; border-radius:4px; display:inline-block;">
                          Download Invoice
                        </a>
                      </div>
                    </div>
                  </div>
                  `,
          attachments: [
            {
              filename: `invoice_${newPayment.id}.pdf`,
              path: invoicePath,
            },
          ],
        });
        console.log("Invoice stored in DB");

        console.log("Invoice stored in DB", invoice.id);

        console.log("Mail after successful Invice", infoNew);
        console.log("Mail after successful payment", info, infoNew);

        const firstGetadminDetails = await prisma.admin.findUnique({
          where: { id: newPayment.adminId },
        });

        console.log(
          "GET BOTH USER AND ADMIN DETAILE BEFORE PAYMENT STATUS UPDATE",
          firstGetadminDetails
        );

        if (newPayment.userId !== null) {
          updatedUser = await prisma.user.update({
            where: { id: newPayment.userId },
            data: {
              paymentStatus: "completed",
              paymentId: payment.id,
            },
          });
        } else if (newPayment.adminId !== null) {
          updatedUser = await prisma.admin.update({
            where: { id: newPayment.adminId },
            data: {
              paymentStatus: "completed",
              paymentId: payment.id, // ✅ Update scalar field
            },
          });
        } else {
          console.error(
            "Error: Neither userId nor adminId is found in newPayment!"
          );
        }

        // Step 2: Update payment status to 'completed' in the database
        const updateInvoiceId = await prisma.payment.update({
          where: { id: existingPayment.id }, // Use the unique `id` field here
          data: {
            invoiceId: invoice.id,
          },
        });

        console.log(
          "Payment Successful!",
          updatedUser,
          newPayment,
          updateInvoiceId
        );

        return res.status(200).json({
          message:
            "Payment verified and details stored successfully, Subscription renewed successfully!",
          payment: newPayment,
          user: updatedUser,
          invoiceId: invoice.id,
        });
      } else {
        res
          .status(400)
          .json({ message: "Payment not successful", status: payment.status });
      }
    } catch (error) {
      console.error("Error during payment verification or storage:", error);
      res.status(500).send("Error processing payment. Please try again!");
    }
  } else {
    // Step 4: Invalid payment signature handling
    return res.status(400).json({ message: "Invalid payment signature" });
  }
};

const getPaymentDetails = async (req, res) => {
  console.log("Get Till Here!");
  const { Id } = req.params;

  console.log("Body", req.body);

  // Ensure Id is valid
  if (!Id || isNaN(Id)) {
    return res.status(400).json({ error: "Invalid user ID" });
  }

  try {
    let userInfo = null;
    let userType = null;
    let userId = null;
    let adminId = null;

    // Find user first
    userInfo = await prisma.user.findUnique({
      where: { id: parseInt(Id) },
    });

    if (userInfo) {
      userType = "user";
      userId = parseInt(Id);
    }

    // If not found, check if it's an admin
    if (!userInfo) {
      userInfo = await prisma.admin.findUnique({
        where: { id: parseInt(Id) },
      });

      if (userInfo) {
        userType = "admin";
        adminId = parseInt(Id);
      }
    }

    console.log("UserType:", userType);
    console.log("User Info:", userInfo);

    // Ensure userInfo exists and has a valid paymentId
    if (!userInfo || !userInfo.paymentId) {
      return res.status(404).json({ message: "Payment details not found" });
    }

    // Fetch all payment records for either userId or adminId
    const paymentDetails = await prisma.payment.findMany({
      where: {
        OR: [
          { userId: userId || undefined },
          { adminId: adminId || undefined },
        ],
      },
    });

    if (!paymentDetails || paymentDetails.length === 0) {
      return res.status(404).json({ message: "No payment details found" });
    }

    res.status(200).json(paymentDetails);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch Paymemt Deatils" });
  }
};

const getInvoiceDownload = async (req, res) => {
  const { paymentId } = req.params; // Extract username

  // Use a correct file path inside the protected directory
  const invoiceFilePath = path.resolve(
    __dirname,
    "..",
    "payment",
    "invoices",
    `invoice_${paymentId}.pdf`
  );
  console.log("Invoice Pdf file path:", invoiceFilePath); // Check the generated path

  // Check if the file exists
  if (!fs.existsSync(invoiceFilePath)) {
    console.error("Invoice Pdf file not found:", invoiceFilePath);
    return res.status(404).send("Invoice Pdf file not found.");
  }

  // Send the file for download
  res.download(invoiceFilePath, `invoice_${paymentId}.pdf`, (err) => {
    if (err) {
      console.error("Error in downloading Invoice file:", err);
      return res.status(500).send("Could not download the file.");
    }
  });
};

module.exports = {
  createOrder,
  getPayment,
  getPaymentDetails,
  getInvoiceDownload,
};
