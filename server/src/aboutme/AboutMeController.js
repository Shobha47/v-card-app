const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Create AboutMe for a user
const createAboutMe = async (req, res) => {
  const {
    userId,
    introduction,
    companyName,
    companyAddress,
    designation,
    vaccinated,
    color,
  } = req.body;

  if (!introduction && !companyName && !companyAddress && !designation) {
    return res.status(400).json({ error: "All text fields are required" });
  }

  try {
    const existingAboutMe = await prisma.aboutMe.findUnique({
      where: { userId: parseInt(userId) },
    });

    if (existingAboutMe) {
      return res
        .status(400)
        .json({ error: "User already has an AboutMe record" });
    }

    const newAboutMe = await prisma.aboutMe.create({
      data: {
        introduction,
        companyName,
        companyAddress,
        designation,
        vaccinated,
        color,
        user: {
          connect: { id: parseInt(userId) },
        },
      },
    });
    res
      .status(201)
      .json({ message: "About Me Successfully Updated", newAboutMe });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create AboutMe" });
  }
};

// Update AboutMe for a user
const updateAboutMe = async (req, res) => {
  const {
    userId,
    introduction,
    companyName,
    companyAddress,
    designation,
    vaccinated,
    color,
  } = req.body;

  if (!introduction && !companyName && !companyAddress && !designation) {
    return res.status(400).json({ error: "All text fields are required" });
  }

  try {
    // Check if the AboutMe record exists before updating
    const existingAboutMe = await prisma.aboutMe.findUnique({
      where: { userId: parseInt(userId) },
    });

    if (!existingAboutMe) {
      return res.status(404).json({ error: "AboutMe not found" });
    }

    const updatedAboutMe = await prisma.aboutMe.update({
      where: { userId: parseInt(userId) },
      data: {
        introduction,
        companyName,
        companyAddress,
        designation,
        vaccinated,
        color,
      },
    });

    res
      .status(200)
      .json({ message: "About Me Successfully Updated", updatedAboutMe });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update AboutMe" });
  }
};

// Get AboutMe for a user
const getAboutMe = async (req, res) => {
  const { userId } = req.params; // Assuming you're passing the userId in the URL

  try {
    const aboutMe = await prisma.aboutMe.findUnique({
      where: {
        userId: parseInt(userId), // Ensure it's an integer
      },
    });

    if (!aboutMe) {
      return res.status(404).json({ error: "AboutMe not found" });
    }

    res.status(200).json(aboutMe);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch AboutMe" });
  }
};

module.exports = {
  createAboutMe,
  updateAboutMe,
  getAboutMe,
};
