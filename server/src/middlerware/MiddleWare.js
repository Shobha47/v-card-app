const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const jwt = require("jsonwebtoken");
require('dotenv').config();

const Middleware = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

        if (!token) {
            return res.status(401).json({ message: "No token provided" });
        }

        console.log("Received Token:", token);

        // Verify the token and decode payload
        const decoded = jwt.verify(token, process.env.SECRET_KEY);

        console.log("Decoded Token:", decoded); // Debugging

        const userId = decoded.userId || decoded.id;
        const userRole = decoded.role;

        if (!userId) {
            return res.status(403).json({ message: "Invalid token structure" });
        }

        console.log("Extracted User ID:", userId);
        console.log("Extracted User Role:", userRole);

        if (userRole === 'user') {
            const userInfo = await prisma.user.findUnique({
                where: { id: parseInt(userId) }, // Ensure ID is an integer
            });

            if (userInfo) {
                req.userId = userInfo.id;
                req.userType = 'user';
                console.log("Middleware: User authenticated:", userInfo);
                return next();
            }
        } else if (userRole === 'admin') {
            const adminInfo = await prisma.admin.findUnique({
                where: { id: parseInt(userId) },
            });

            if (adminInfo) {
                req.adminId = adminInfo.id;
                req.userType = 'admin';
                console.log("Middleware: Admin authenticated:", adminInfo);
                return next();
            }
        }

        return res.status(403).json({ message: "User or Admin Not Found" });

    } catch (err) {
        console.error("Middleware Error:", err);
        return res.status(403).json({ message: "Invalid token" });
    }
};

module.exports = Middleware;
