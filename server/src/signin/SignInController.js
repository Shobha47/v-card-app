const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

async function SignIn(req, res, next) {
  try {
    const { email, password } = req.body;

    let userInfo, userType;

    // Find user
    userInfo = await prisma.user.findUnique({ where: { email: email } });
    if (userInfo) userType = "user";

    // If not found, check for admin
    if (!userInfo) {
      userInfo = await prisma.admin.findUnique({ where: { email: email } });
      if (userInfo) userType = "admin";
    }

    console.log("UserType", userType);

    if (!userInfo) {
      return res.status(404).json({ message: "User or Admin Not Found" });
    }

    console.log("User payment Status", userInfo.paymentStatus);

    console.log("USER DETAILS", userInfo);

    if (!userInfo.isVerified) {
      return res.status(403).json({ message: "Verify Your Email" });
    }

    // Dynamically construct the `where` clause based on userType
    // const getPaymentDetails = await prisma.payment.findFirst({
    //   where: {
    //     [userType === "user" ? "userId" : "adminId"]: userInfo.id,
    //   },
    // });

    const getPaymentDetails = await prisma.payment.findFirst({
      where: {
        adminId: 5, // Assuming you are fetching payments for adminId = 5
      },
      orderBy: {
        createdAt: "desc", // Orders by latest createdAt
      },
    });

    console.log("Get Payment Details in Sing Up", getPaymentDetails);

    // if (
    //   userInfo.paymentStatus === "unpaid" ||
    //   new Date(userInfo.subscriptionEndDate) <= new Date()
    // ) {
    //   return res.status(403).json({ message: "Make Payments First!" });
    // }

    // Check if subscription has ended
    if (new Date(getPaymentDetails.subscriptionEndDate) <= new Date()) {
      // Update paymentStatus to 'unpaid' if subscription has ended
      if (userType === "user") {
        await prisma.user.update({
          where: { id: userInfo.id },
          data: { paymentStatus: "unpaid" },
        });
      } else if (userType === "admin") {
        await prisma.admin.update({
          where: { id: userInfo.id },
          data: { paymentStatus: "unpaid" },
        });
      }

      return res.status(403).json({ message: "Make Payments First!" });
    }

    // if (userInfo.paymentStatus === "unpaid") {
    //   return res.status(403).json({ message: "Make Payments First!" });
    // }

    console.log("CHECKED USER PAYMENT STATUS.....................");

    const encryptedPassword = await bcrypt.compare(password, userInfo.password);
    if (!encryptedPassword) {
      return res
        .status(401)
        .json({ message: "Login Failed, Incorrect Password" });
    }

    const secretKey = process.env.SECRET_KEY;
    const signToken = jwt.sign(
      { id: userInfo.id, role: userInfo.role },
      secretKey,
      { expiresIn: "30d" }
    );

    const emailToSend = userInfo.email;

    // ✅ Move email sending **before** sending the response
    try {
      await transporter.sendMail({
        from: '"Maddison Foo Koch 👻" <heyaai.com@gmail.com>',
        to: emailToSend,
        subject: "Hello ✔",
        text: "Hello world?",
        html: `<b>Hello world?</b>`,
      });

      console.log("Mail sent successfully");
    } catch (mailError) {
      console.error("Error sending email:", mailError);
      // Optionally, log the error but do not send another response
    }

    // ✅ Send the response **only once**, after email processing
    return res.status(200).json({
      message: "Successful Login",
      userDataInfo: {
        id: userInfo.id,
        email: userInfo.email,
        name: userInfo.name,
        role: userInfo.role,
      },
      token: "Bearer " + signToken,
    });
  } catch (error) {
    console.error("Error in Login:", error);
    return res.status(500).json({ message: "Error in Login" });
  }
}

async function checkUser(req, res) {
  try {
    const { email, password } = req.body;

    const userInfo = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!userInfo) {
      return res.status(404).json({ message: "User Not Found!" });
    }

    const matchUserCred = await bcrypt.compare(password, userInfo.password);
    console.log("PASSWPRD MATCH");

    if (!matchUserCred) {
      return res.status(401).send({ message: "No User Found Here" });
    }

    delete userInfo.password;
    res.status(200).send({ message: "User Found Here", User: userInfo });
  } catch (error) {
    console.error("Error in checkUser:", error);
    res.status(500).json({ message: "Error in Login" });
  }
}

module.exports = {
  SignIn,
  checkUser,
};
