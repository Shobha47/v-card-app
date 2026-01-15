const multer = require("multer");
const path = require("path");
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

const upload = multer({ storage });

//create

const createQRCode = async (req, res) => {
  const { userId } = req.params;
  const { upiId } = req.body;

  // Log the request data
  console.log("DATA", req.body);

  // Prepare image URL only if a file is uploaded
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

  try {
    // Check if QR code already exists for the given AboutMe
    const existingQRCode = await prisma.qRCode.findUnique({
      where: { userId: parseInt(userId) },
    });

    if (existingQRCode) {
      return res
        .status(400)
        .json({ error: "QR Code already exists for this AboutMe" });
    }

    // Create a new QR Code record, file is optional
    const qrCodeData = {
      user: { connect: { id: parseInt(userId) } },
    };

    // Add upiId if provided
    if (upiId) {
      qrCodeData.upiId = upiId;
    }

    // Include file details only if a file is uploaded
    if (imageUrl) {
      qrCodeData.fileName = req.file.originalname;
      qrCodeData.filePath = imageUrl;
    }

    // Ensure that at least one of `upiId` or `fileName` is provided
    if (!upiId && !imageUrl) {
      return res
        .status(400)
        .json({ error: "Either UPI ID or QR code image must be provided" });
    }

    // Create the QR Code record in the database
    const qrCode = await prisma.qRCode.create({
      data: qrCodeData,
    });

    res.status(200).json({ message: "QR Code created successfully", qrCode });
  } catch (error) {
    console.error("Error creating QR code:", error); // Log detailed error
    res.status(500).json({ error: "Internal server error" });
  }
};

const createTeamQRCode = async (req, res) => {
  const { upiId } = req.body;
  const { cardId } = req.params;

  // Log the request data
  console.log("Team QRCode DATA", req.body);

  // Prepare image URL only if a file is uploaded
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

  console.log("TEAM QRCode BANNER IMAHE URL", req.file, upiId, cardId);

  try {
    // Check if QR code already exists for the given AboutMe
    const existingQRCode = await prisma.qRCode.findUnique({
      where: { businessCardId: parseInt(cardId) },
    });

    if (existingQRCode) {
      return res
        .status(400)
        .json({ error: "Team QR Code already exists for this AboutMe" });
    }

    // Create a new QR Code record, file is optional
    const qrCodeData = {
      businessCard: { connect: { id: parseInt(cardId) } },
    };

    // Add upiId if provided
    if (upiId) {
      qrCodeData.upiId = upiId;
    }

    // Include file details only if a file is uploaded
    if (imageUrl) {
      qrCodeData.fileName = req.file.originalname;
      qrCodeData.filePath = imageUrl;
    }

    // Ensure that at least one of `upiId` or `fileName` is provided
    if (!upiId && !imageUrl) {
      return res
        .status(400)
        .json({ error: "Either UPI ID or QR code image must be provided" });
    }

    // Create the QR Code record in the database
    const qrCode = await prisma.qRCode.create({
      data: qrCodeData,
    });

    res
      .status(200)
      .json({ message: "Team QR Code created successfully", qrCode });
  } catch (error) {
    console.error("Error creating Team QR code:", error); // Log detailed error
    res.status(500).json({ error: "Internal server error" });
  }
};

// Update QR code
const updateQRCode = async (req, res) => {
  const { userId } = req.params;
  const { upiId } = req.body;

  try {
    const updateData = {};

    // Conditionally add UPI ID and image fields
    if (upiId) updateData.upiId = upiId;
    if (req.file) {
      updateData.fileName = req.file.originalname;
      updateData.filePath = `/uploads/${req.file.filename}`;
    }

    const qrCode = await prisma.qRCode.update({
      where: { userId: parseInt(userId) },
      data: updateData,
    });

    res.status(200).json({ message: "QR Code updated successfully", qrCode });
  } catch (error) {
    console.error("Error updating QR code:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Update QR code
const updateTeamQRCode = async (req, res) => {
  const { upiId } = req.body;
  const { cardId } = req.params;

  try {
    const updateData = {};

    // Conditionally add UPI ID and image fields
    if (upiId) updateData.upiId = upiId;
    if (req.file) {
      updateData.fileName = req.file.originalname;
      updateData.filePath = `/uploads/${req.file.filename}`;
    }

    const qrCode = await prisma.qRCode.update({
      where: { businessCardId: parseInt(cardId) },
      data: updateData,
    });

    res
      .status(200)
      .json({ message: "Team QR Code updated successfully", qrCode });
  } catch (error) {
    console.error("Error updating Team QR code:", error);
    res.status(500).json({ error: "Internal server error in Team QR Code" });
  }
};

// Get QR Code
const getQRCode = async (req, res) => {
  const { userId } = req.params;

  console.log("QR CODE GET METHOD", userId);

  try {
    const qrCodeInfo = await prisma.qRCode.findUnique({
      where: { userId: parseInt(userId) },
    });

    if (!qrCodeInfo) {
      return res.status(404).json({ error: "QR Code not found" });
    }

    res.status(200).json(qrCodeInfo);

    //console.log("Qr Code Detail Sent successfully")
  } catch (error) {
    console.error("Error fetching QR Code:", error);
    res.status(500).json({ error: "Failed to fetch QR Code" });
  }
};

// Get QR Code
const getTeamQRCode = async (req, res) => {
  const { cardId } = req.params;

  try {
    const qrCodeInfo = await prisma.qRCode.findUnique({
      where: {
        businessCardId: parseInt(cardId),
      },
    });

    if (!qrCodeInfo) {
      return res.status(404).json({ error: "Team QR Code not found" });
    }

    res.status(200).json(qrCodeInfo);

    //console.log("Qr Code Detail Sent successfully")
  } catch (error) {
    console.error("Error fetching Team QR Code:", error);
    res.status(500).json({ error: "Failed to Team fetch QR Code" });
  }
};

module.exports = {
  upload,
  createQRCode,
  updateQRCode,
  getQRCode,
  createTeamQRCode,
  updateTeamQRCode,
  getTeamQRCode,
};
