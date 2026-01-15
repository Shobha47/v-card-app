const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Create Business Card for a user
const createBusinessCard = async (req, res) => {
  const {
    username,
    name,
    email,
    introduction,
    phoneno,
    department,
    designation,
    vaccinated,
    adminId,
  } = req.body;

  if (
    !introduction ||
    !username ||
    !name ||
    !designation ||
    !email ||
    !department ||
    !phoneno
  ) {
    return res.status(400).json({ error: "All text fields are required" });
  }

  try {
    // Check if the username or email already exists in the database for other business cards
    const usernameExists = await prisma.businessCard.findFirst({
      where: { username },
    });

    const emailExists = await prisma.businessCard.findFirst({
      where: { email },
    });

    if (usernameExists) {
      console.log("Business card with this username already exists!");
      return res.status(400).json({
        error: "Username already has been taken. Please try another username.",
      });
    }

    if (emailExists) {
      console.log("Business card with this email already exists!");
      return res.status(400).json({
        error: "Email already has been taken. Please try another email.",
      });
    }

    // Create a new business card
    const newBusinesscard = await prisma.businessCard.create({
      data: {
        username,
        name,
        email,
        phoneno,
        introduction,
        designation,
        department,
        vaccinated,
        admin: {
          connect: { id: parseInt(adminId) },
        },
      },
    });

    res
      .status(201)
      .json({ message: "Business Card Successfully Created", newBusinesscard });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to Create Business Card" });
  }
};

// Get QR Code
const getBusinessCardInfo = async (req, res) => {
  const { adminId } = req.params;
  console.log("AdminId from request params in business Card:", adminId);

  // Ensure adminId is parsed as an integer
  const parsedAdminId = parseInt(adminId);

  if (isNaN(parsedAdminId)) {
    return res.status(400).json({ error: "Invalid Admin ID in Businesscard" });
  }

  try {
    const businesscardInfo = await prisma.businessCard.findMany({
      where: {
        adminId: parsedAdminId,
      },
    });

    console.log("Get Business Card Admin Id IMPORTANT", adminId, parsedAdminId);

    if (!businesscardInfo) {
      return res.status(404).json({ error: "Business Card Info not found" });
    }

    res.status(200).json(businesscardInfo);
  } catch (error) {
    console.error("Error fetching Business Card Info:", error);
    res.status(500).json({ error: "Failed to fetch Business Card Info" });
  }
};

const getBusinessCardUserInfo = async (req, res) => {
  const { businessCardId } = req.params;
  console.log(
    "businessCardId from request params in business Card:",
    businessCardId
  );

  // Ensure adminId is parsed as an integer
  const parsedBusinessCardId = parseInt(businessCardId);

  if (isNaN(parsedBusinessCardId)) {
    return res.status(400).json({ error: "Invalid Admin ID in Businesscard" });
  }

  try {
    const businesscardInfo = await prisma.businessCard.findUnique({
      where: {
        id: parsedBusinessCardId,
      },
    });

    console.log(
      "Get Business Card Admin Id IMPORTANT",
      businessCardId,
      parsedBusinessCardId
    );

    if (!businesscardInfo) {
      return res.status(404).json({ error: "Business Card Info not found" });
    }

    res.status(200).json(businesscardInfo);
  } catch (error) {
    console.error("Error fetching Business Card Info:", error);
    res.status(500).json({ error: "Failed to fetch Business Card Info" });
  }
};

// Update QR code
const updateBusinessUserInfo = async (req, res) => {
  const {
    username,
    name,
    email,
    introduction,
    phoneno,
    department,
    designation,
    vaccinated,
    businessCardId,
  } = req.body;

  if (
    !introduction ||
    !username ||
    !name ||
    !designation ||
    !email ||
    !department ||
    !phoneno
  ) {
    return res.status(400).json({ error: "All text fields are required" });
  }

  console.log("Update Business card User Info", req.body);

  try {
    const existingBusinessCardUser = await prisma.businessCard.findUnique({
      where: { id: parseInt(businessCardId) },
    });

    if (!existingBusinessCardUser) {
      return res
        .status(400)
        .json({ error: "Company Info dosent exists for this Admin Id" });
    }

    const businessData = await prisma.businessCard.findUnique({
      where: { id: parseInt(businessCardId) },
    });

    console.log("BusninessCardUserData", businessData);

    const fieldsToUpdate = {
      introduction,
      email,
      phoneno,
      department,
      designation,
      vaccinated,
      username,
      name,
    };

    Object.keys(fieldsToUpdate).forEach((key) => {
      if (fieldsToUpdate[key]) {
        businessData[key] = fieldsToUpdate[key];
      }
    });

    const BusninessCardUserUpdate = await prisma.businessCard.update({
      where: { id: parseInt(businessCardId) },
      data: fieldsToUpdate,
    });

    res.status(200).json({
      message: "Busniness Card Info updated successfully",
      BusninessCardUserUpdate,
    });
  } catch (error) {
    console.error("Error updating Busniness Card Info:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const deleteBusinessCard = async (req, res) => {
  const { businessCardId } = req.params; // Get the business card ID from params

  if (!businessCardId || isNaN(parseInt(businessCardId))) {
    return res.status(400).json({ error: "Invalid Business Card ID" });
  }

  try {
    const deletedCard = await prisma.businessCard.delete({
      where: { id: parseInt(businessCardId) },
    });

    res
      .status(200)
      .json({ message: "Business Card deleted successfully", deletedCard });
  } catch (error) {
    console.error("Error deleting Business Card:", error);
    res.status(500).json({ error: "Failed to delete Business Card" });
  }
};

module.exports = {
  createBusinessCard,
  getBusinessCardInfo,
  deleteBusinessCard,
  getBusinessCardUserInfo,
  updateBusinessUserInfo,
};
