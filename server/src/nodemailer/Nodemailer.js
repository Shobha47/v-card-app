const nodemailer = require('nodemailer');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER, // your Gmail address
        pass: process.env.GMAIL_PASS  // your Gmail password or app password
    }
});

const generateResetToken = (email) => {
    const secret = process.env.JWT_SECRET + email;
    const token = jwt.sign({ email }, secret, { expiresIn: '1h' });
    return token;
}

const sendResetPasswordEmail = async (email, token) => {
    const resetUrl = `http://yourdomain.com/reset-password?token=${token}&email=${email}`;
    
    const mailOptions = {
        from: process.env.GMAIL_USER,
        to: email,
        subject: 'Password Reset',
        html: `<p>You requested a password reset. Click <a href="${resetUrl}">here</a> to reset your password.</p>`
    };
    
    await transporter.sendMail(mailOptions);
}
