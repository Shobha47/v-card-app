const multer = require("multer");
const path = require("path");
const fs = require("fs"); // Add this line to import the fs module
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Set up multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  },
});

// Expecting specific fields for file uploads
const upload = multer({ storage }).fields([
  { name: "pfpFileName", maxCount: 1 },
  { name: "logoFileName", maxCount: 1 },
]);

const uploadTeam = multer({ storage });

// Create profile function
const createProfile = async (req, res) => {
  // Check if either file exists in the request
  const pfpFile = req.files?.pfpFileName?.[0];
  const logoFile = req.files?.logoFileName?.[0];

  console.log("Pfp", req.files);
  console.log("Pfp", pfpFile);
  console.log("logo", logoFile);

  if (!pfpFile && !logoFile) {
    return res.status(400).json({ error: "No files uploaded" });
  }

  try {
    const { userId } = req.params;

    // Prepare data based on provided files
    const pfpFilePath = pfpFile ? `/uploads/${pfpFile.filename}` : null;
    const logoFilePath = logoFile ? `/uploads/${logoFile.filename}` : null;

    // Create a new profile picture entry in Prisma
    const newProfilePicture = await prisma.profilePicture.create({
      data: {
        pfpFileName: pfpFile ? pfpFile.originalname : undefined,
        pfpFilePath,
        logoFileName: logoFile ? logoFile.originalname : undefined,
        logoFilePath,
        userId: parseInt(userId),
      },
    });

    return res.status(201).json({
      message: "Profile Picture Successfully Created",
      newProfilePicture,
    });
  } catch (error) {
    console.error("Error creating profile picture:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const createTeamProfile = async (req, res) => {
  const { upiId } = req.body;
  const { cardId } = req.params;

  // Check if either file exists in the request
  const pfpFile = req.file?.filename;

  // Log the request data
  console.log("Team Profile Picture DATA", req.body);

  console.log(
    "TEAM Profile Picture BANNER IMAHE URL",
    req.file,
    req.file?.filename,
    cardId
  );

  console.log("Pfp", req.file);
  console.log("Pfp", pfpFile);

  if (!pfpFile) {
    return res.status(400).json({ error: "No files uploaded" });
  }

  try {
    // Prepare data based on provided files
    const pfpFilePath = pfpFile ? `/uploads/${pfpFile}` : null;

    // Create a new profile picture entry in Prisma
    const newProfilePicture = await prisma.profilePicture.create({
      data: {
        pfpFileName: req.file.originalname,
        pfpFilePath,
        businessCardId: parseInt(cardId),
      },
    });

    return res.status(201).json({
      message: "Team Profile Picture Successfully Created",
      newProfilePicture,
    });
  } catch (error) {
    console.error("Error creating Team profile picture:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Update
const updateProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const existingPicture = await prisma.profilePicture.findUnique({
      where: { userId: parseInt(userId) },
    });

    if (!existingPicture) {
      return res.status(404).json({ error: "Profile picture not found" });
    }

    const { pfpFileName, logoFileName } = req.files;

    // Prepare data to update
    const updateData = {};
    let pfpFilePath, logoFilePath;

    if (pfpFileName) {
      pfpFilePath = `/uploads/${pfpFileName[0].filename}`;
      updateData.pfpFileName = pfpFileName[0].originalname || null;
      updateData.pfpFilePath = pfpFilePath;

      // Remove old pfp file if it exists
      // Check if the old file exists before deleting
      if (
        existingPicture.pfpFileName &&
        fs.existsSync(
          path.join(__dirname, "../uploads", existingPicture.pfpFileName)
        )
      ) {
        fs.unlinkSync(
          path.join(__dirname, "../uploads", existingPicture.pfpFileName)
        );
      }
    }

    if (logoFileName) {
      logoFilePath = `/uploads/${logoFileName[0].filename}`;
      updateData.logoFileName = logoFileName[0].originalname || null;
      updateData.logoFilePath = logoFilePath;

      // Remove old logo file if it exists
      // Check if the old logo file exists before deleting
      if (
        existingPicture.logoFileName &&
        fs.existsSync(
          path.join(__dirname, "../uploads", existingPicture.logoFileName)
        )
      ) {
        fs.unlinkSync(
          path.join(__dirname, "../uploads", existingPicture.logoFileName)
        );
      }
    }

    console.log("pfp", pfpFileName);
    console.log("logo", logoFileName);

    const profilePicture = await prisma.profilePicture.update({
      where: { userId: parseInt(userId) },
      data: updateData,
    });

    return res.json({
      message: "Profile Picture Successfully Updated",
      profilePicture,
    });
  } catch (error) {
    console.error("Error updating profile picture:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Update
const updateTeamProfile = async (req, res) => {
  const { cardId } = req.params;

  console.log("Get Cardid", cardId);

  console.log("Team Pfp DATA", req.file);

  try {
    const existingPicture = await prisma.profilePicture.findUnique({
      where: { businessCardId: parseInt(cardId) },
    });

    if (!existingPicture) {
      return res.status(404).json({ error: "Profile picture not found" });
    }

    const pfpFile = req.file; // ✅ Correct way to get single file

    if (!pfpFile) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    // Prepare data to update
    const updateData = {};
    let pfpFilePath;

    if (pfpFile) {
      pfpFilePath = `/uploads/${pfpFile.filename}`;
      updateData.pfpFileName = pfpFile.originalname || null;
      updateData.pfpFilePath = pfpFilePath;

      // Remove old pfp file if it exists
      // Check if the old file exists before deleting
      if (
        existingPicture.pfpFileName &&
        fs.existsSync(
          path.join(__dirname, "../uploads", existingPicture.pfpFileName)
        )
      ) {
        fs.unlinkSync(
          path.join(__dirname, "../uploads", existingPicture.pfpFileName)
        );
      }
    }

    const profilePicture = await prisma.profilePicture.update({
      where: { businessCardId: parseInt(cardId) },
      data: updateData,
    });

    return res.json({
      message: "Profile Picture Successfully Updated",
      profilePicture,
    });
  } catch (error) {
    console.error("Error updating profile picture:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get
const getProfile = async (req, res) => {
  const { userId } = req.params;

  try {
    const profilePicture = await prisma.profilePicture.findUnique({
      where: { userId: parseInt(userId) },
    });

    if (!profilePicture) {
      return res.status(404).json({ error: "Profile picture not found" });
    }

    res.json(profilePicture);
  } catch (error) {
    console.error("Error fetching profile picture:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getTeamProfile = async (req, res) => {
  const { cardId } = req.params;

  try {
    const profilePictureInfo = await prisma.profilePicture.findUnique({
      where: {
        businessCardId: parseInt(cardId),
      },
    });

    if (!profilePictureInfo) {
      return res.status(404).json({ error: "Team Profile Piture not found" });
    }

    res.status(200).json(profilePictureInfo);

    //console.log("Qr Code Detail Sent successfully")
  } catch (error) {
    console.error("Error fetching Team Profile Piture:", error);
    res.status(500).json({ error: "Failed to Team fetch Profile Piture" });
  }
};

module.exports = {
  upload,
  createProfile,
  updateProfile,
  getProfile,
  createTeamProfile,
  uploadTeam,
  updateTeamProfile,
  getTeamProfile,
};
