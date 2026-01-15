const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Mock function to simulate verification code validation
const isCodeValid = (code) => code === "1234"; // Replace with real verification logic

const verifyPhone = async (req, res) => {
  const { userId, phoneCode } = req.body;

  try {
    // Validate the verification code
    if (!isCodeValid(phoneCode)) {
      return res.status(400).json({ message: "Invalid verification code" });
    }

    // Update the phoneVerified field to true
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { phoneVerified: true },
    });

    res.status(200).json({
      message: "Phone number verified successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Phone verification error:", error);
    res.status(500).json({ message: "Server error while verifying phone" });
  }
};

module.exports = {
    verifyPhone
}
