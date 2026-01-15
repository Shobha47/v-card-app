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

console.log("GMAIL_USER:", process.env.GMAIL_USER);
console.log("GMAIL_PASS:", process.env.GMAIL_PASS);

const SignUp = async (req, res) => {
  try {
    const { name, username, email, phoneno, password } = req.body;

    await prisma.$disconnect();
    await prisma.$connect();

    // Check if a user with the provided email or username exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
    });

    // Check if a user with the provided email or username exists
    const existingAdmin = await prisma.admin.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
    });

    console.log("existing admin", existingAdmin);
    console.log("existing user", existingUser);

    // if (existingUser || existingAdmin) {
    //     if (existingUser && existingUser.username === username) {
    //         return res.status(400).send({ error: "Username already exists, try another Username" });
    //     }
    //     if (existingAdmin && existingAdmin.username === username) {
    //         return res.status(400).send({ error: "Username already exists, try another Username" });
    //     }
    //     if ((existingUser && existingUser.email) || (existingAdmin && existingAdmin.email) ) {
    //         console.log("EMAILS", existingAdmin.email);
    //         if (existingUser?.isVerified || existingAdmin?.isVerified ) {
    //             return res.status(400).send({ error: "User or Admin already exists and is verified." });
    //         } else {
    //             // Generate a new verification token and update it
    //             const verificationToken = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1h' });

    //             await prisma.user.update({
    //                 where: { email },
    //                 data: { verificationToken }
    //             });

    //             // Resend the verification email
    //             const verificationLink = `http://localhost:3000/verify-email?token=${verificationToken}`;
    //             await transporter.sendMail({
    //                 from: process.env.GMAIL_USER,
    //                 to: email,
    //                 subject: 'Verify your email (Resent)',
    //                 text: `Click this link to verify your email: ${verificationLink}`,
    //             });

    //             console.log("Resent verification email:", verificationLink);
    //             return res.send({ message: "Verification email resent. Please check your inbox to verify your account." });
    //         }
    //     }
    // }

    if (existingUser || existingAdmin) {
      const user = existingUser || existingAdmin;

      // If the user exists but is not verified, resend verification email
      if (!user.isVerified) {
        const verificationToken = jwt.sign({ email }, process.env.JWT_SECRET, {
          expiresIn: "1h",
        });

        // Update the verification token
        await prisma.user.update({
          where: { email },
          data: { verificationToken },
        });

        const verificationLink = `http://localhost:3000/verify-email?token=${verificationToken}`;
        await transporter.sendMail({
          from: process.env.GMAIL_USER,
          to: email,
          subject: "Verify your email (Resent)",
          text: `Click this link to verify your email: ${verificationLink}`,
        });

        console.log("Resent verification email:", verificationLink);
        return res.send({
          message:
            "Verification email resent. Please check your inbox to verify your account.",
        });
      } else {
        // If the user is verified and username exists
        if (user.username === username) {
          return res
            .status(400)
            .send({ error: "Username already exists, try another Username" });
        }
        if (user.email === email) {
          return res.status(400).send({ error: "Email already exists" });
        }
      }
    }

    // If no user exists, proceed with registration
    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = jwt.sign({ email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    const phonenoString = phoneno ? phoneno.toString() : "";

    try {
      const createNewUser = await prisma.user.create({
        data: {
          name,
          username,
          email,
          phoneno: phonenoString,
          password: hashedPassword,
          verificationToken,
        },
      });

      const verificationLink = `http://localhost:3000/verify-email?token=${verificationToken}`;
      await transporter.sendMail({
        from: process.env.GMAIL_USER,
        to: email,
        subject: "Verify your email",
        text: `Click this link to verify your email: ${verificationLink}`,
      });

      console.log("Verification mail:", verificationLink);
      res.send({
        message:
          "User registered. Please check your email to verify your account.",
        user: createNewUser,
      });
    } catch (error) {
      if (error.code === "P2002") {
        if (error.meta.target.includes("username")) {
          return res
            .status(400)
            .send({ error: "Username already exists, try another Username" });
        }
        if (error.meta.target.includes("email")) {
          return res.status(400).send({ error: "Email already exists" });
        }
      }
      throw error; // Re-throw if it’s not a unique constraint error
    }
  } catch (error) {
    console.error("Error in Sign Up:", error);
    res.status(500).send({ error: "Error in Sign Up" });
  } finally {
    await prisma.$disconnect();
  }
};

const emailVerification = async (req, res) => {
  const { token } = req.query;

  console.log("Email Token", token);

  try {
    if (!token) {
      return res.status(400).send({ error: "Token is missing" });
    }

    console.log("Received token:", token);

    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded token:", decoded);

    if (!decoded || !decoded.email) {
      throw new Error("Invalid token");
    }

    const { email } = decoded;

    console.log("email line 148", decoded);

    // Update the user's verified status
    await prisma.user.update({
      where: { email },
      data: { isVerified: true, verificationToken: null },
    });

    res.status(200).send({ message: "Email verified successfully" });
  } catch (error) {
    console.log("Error during email verification:", error);
    res.status(401).send({ error: "Invalid or expired token" });
  }
};

module.exports = {
  SignUp,
  emailVerification,
};
