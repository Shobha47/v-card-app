const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER, // your Gmail address
    pass: process.env.GMAIL_PASS, // your Gmail password or app password
  },
});

async function ForgotPass(req, res) {
  const { email } = req.body;

  try {
    let userInfo, userType;

    // Find user
    userInfo = await prisma.user.findUnique({ where: { email: email } });
    if (userInfo) userType = "user";

    // If not found, check for admin
    if (!userInfo) {
      userInfo = await prisma.admin.findUnique({ where: { email: email } });
      if (userInfo) userType = "admin";
    }

    console.log("UserType in Forgot Password", userType);

    if (!userInfo) {
      return res.status(404).json({ message: "User or Admin Not Found" });
    }

    console.log("UserInfo in Forgot Password", userInfo);

    // const userInfo = await prisma.user.findUnique({
    //     where: {
    //         email: email
    //     }
    // })
    // console.log("User Info", userInfo);

    // if (!userInfo) {
    //     return res.status(404).send({ error: "User not found" });
    // }

    const secret = process.env.JWT_SECRET + userInfo.password; // Adding password to the secret ensures the token is invalidated if the password changes.
    const token = jwt.sign({ email: userInfo.email, id: userInfo.id }, secret, {
      expiresIn: "1h",
    });

    console.log("TOKEN AND SECRET KEY IN FORGOT PASSWORD", secret, token);

    const resetUrl = `http://localhost:3000/reset-password?token=${token}&email=${email}`;

    const mailOptions = await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: email,
      subject: "Password Reset",
      html: `<p>You requested a password reset. Click <a href="${resetUrl}">here</a> to reset your password.</p>`,
    });

    console.log("Mail after Forgot Password Reset req sent", mailOptions);

    return res
      .status(200)
      .send({ message: "Password reset link sent successfully." });
  } catch (error) {
    console.log("Error in Forgot Password", error);
    res.status(500).send({ error: "Error in Forgot Password" });
  }
}

const ChangePassword = async (req, res) => {
  const { email, newPassword, confirmPassword, currentPassword } = req.body;

  console.log("RESET PASSWORD BODY", req.body);
  console.log(
    "CONFIRM PASSWORD",
    newPassword,
    confirmPassword,
    currentPassword
  );

  // Check if newPassword and confirmPassword match
  if (newPassword !== confirmPassword) {
    return res.status(400).json({ error: "Passwords do not match" });
  }

  try {
    let userInfo, userType;

    // Find user
    userInfo = await prisma.user.findUnique({ where: { email: email } });
    if (userInfo) userType = "user";

    // If not found, check for admin
    if (!userInfo) {
      userInfo = await prisma.admin.findUnique({ where: { email: email } });
      if (userInfo) userType = "admin";
    }

    console.log("UserType in Reset Password", userType);

    if (!userInfo) {
      return res.status(404).json({ message: "User or Admin Not Found" });
    }

    console.log("UserInfo in Reset Password", userInfo);

    // Compare currentPassword with the stored hashed password
    const isPasswordMatch = await bcrypt.compare(
      currentPassword,
      userInfo.password
    );
    if (!isPasswordMatch) {
      return res.status(400).json({ error: "Current password is incorrect" });
    }

    // const secret = process.env.JWT_SECRET + userInfo.password;
    // console.log("SERCRET KEY", secret);
    try {
      //const decoded = jwt.verify(token, secret); // Verifies the token

      // jwt.verify(token, secret, async (err, decoded) => {
      //   if (err) {
      //     return res.status(400).send({ error: "Invalid or expired token" });
      //   }

      //   console.log("VERIFY TOKEN IN RESET PASSWORD", token, secret);

      const hashedPassword = await bcrypt.hash(newPassword, 10);

      // await prisma.user.update({
      //   where: { email: email },
      //   data: { password: hashedPassword },
      // });

      if (userType === "user") {
        await prisma.user.update({
          where: { email },
          data: { password: hashedPassword },
        });
      } else {
        await prisma.admin.update({
          where: { email },
          data: { password: hashedPassword },
        });
      }

      console.log("PASSWORD HAS BEEN RESET SUCCESSFULLY!");

      return res.status(200).send({
        message: "Password has been changed successfully.",
      });
    } catch (error) {
      return res.status(401).send({ error: "Invalid or expired token" }); // Token is invalid or expired
    }
  } catch (error) {
    console.log("Error in Reset Password", error);
    return res.status(500).send({ error: "Error in Reset Password" });
  }
};

const ResetPassword = async (req, res) => {
  const { token, email, newPassword, confirmPassword } = req.body;

  console.log("RESET PASSWORD BODY", req.body);
  console.log("CONFIRM PASSWORD", newPassword, confirmPassword);

  // Check if newPassword and confirmPassword match
  if (newPassword !== confirmPassword) {
    return res.status(400).json({ error: "Passwords do not match" });
  }

  try {
    let userInfo, userType;

    // Find user
    userInfo = await prisma.user.findUnique({ where: { email: email } });
    if (userInfo) userType = "user";

    // If not found, check for admin
    if (!userInfo) {
      userInfo = await prisma.admin.findUnique({ where: { email: email } });
      if (userInfo) userType = "admin";
    }

    console.log("UserType in Reset Password", userType);

    if (!userInfo) {
      return res.status(404).json({ message: "User or Admin Not Found" });
    }

    console.log("UserInfo in Reset Password", userInfo);

    // Compare currentPassword with the stored hashed password
    // const isPasswordMatch = await bcrypt.compare(
    //   currentPassword,
    //   userInfo.password
    // );
    // if (!isPasswordMatch) {
    //   return res.status(400).json({ error: "Current password is incorrect" });
    // }

    const secret = process.env.JWT_SECRET + userInfo.password;
    console.log("SERCRET KEY", secret);
    try {
      //const decoded = jwt.verify(token, secret); // Verifies the token

      jwt.verify(token, secret, async (err, decoded) => {
        if (err) {
          return res.status(400).send({ error: "Invalid or expired token" });
        }

        console.log("VERIFY TOKEN IN RESET PASSWORD", token, secret);

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // await prisma.user.update({
        //   where: { email: email },
        //   data: { password: hashedPassword },
        // });

        if (userType === "user") {
          await prisma.user.update({
            where: { email },
            data: { password: hashedPassword },
          });
        } else {
          await prisma.admin.update({
            where: { email },
            data: { password: hashedPassword },
          });
        }

        console.log("PASSWORD HAS BEEN RESET SUCCESSFULLY!");

        return res.status(200).send({
          message: "Password has been reset successfully. Thank You!",
        });
      });
    } catch (error) {
      return res.status(401).send({ error: "Invalid or expired token" }); // Token is invalid or expired
    }
  } catch (error) {
    console.log("Error in Reset Password", error);
    return res.status(500).send({ error: "Error in Reset Password" });
  }
};

module.exports = { ForgotPass, ResetPassword, ChangePassword };
