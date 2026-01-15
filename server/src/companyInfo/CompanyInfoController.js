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

const createCompanyInfo = async (req, res) => {
  //const { adminId } = req.params;
  const {
    mapLink,
    companyName,
    companyAddress,
    companyWebsite,
    industry,
    adminId,
    color,
  } = req.body;

  // Log the request data
  console.log("DATA body", req.body);
  console.log("DATA admin Id", adminId, companyName);
  console.log("Logo File Path:", req.file?.path); // Log the file path

  // Prepare image URL only if a file is uploaded
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

  console.log("ImageUrl", imageUrl);

  try {
    // Check if QR code already exists for the given AboutMe
    const existingCompany = await prisma.company.findUnique({
      where: { adminId: parseInt(adminId) },
    });

    if (existingCompany) {
      return res
        .status(400)
        .json({ error: "Company Info already exists for this Admin Id" });
    }

    // Create a new QR Code record, file is optional
    const companyData = {
      admin: { connect: { id: parseInt(adminId) } },
    };

    // Add upiId if provided
    // if (companyName) {
    //     companyData.companyName = companyName;
    // }

    const fieldsToUpdate = {
      mapLink,
      companyName,
      companyAddress,
      companyWebsite,
      industry,
      color,
    };

    Object.keys(fieldsToUpdate).forEach((key) => {
      if (fieldsToUpdate[key]) {
        companyData[key] = fieldsToUpdate[key];
      }
    });

    // Include file details only if a file is uploaded
    if (imageUrl) {
      companyData.companylogoFileName = req.file.originalname;
      companyData.companylogoFilePath = imageUrl;
    }

    // Ensure that at least one of `upiId` or `fileName` is provided
    if (!companyName && !companyAddress && !companyWebsite && !imageUrl) {
      return res.status(400).json({
        error: "Either Company Info or Company Info image must be provided",
      });
    }

    // Create the QR Code record in the database
    const company = await prisma.company.create({
      data: companyData,
    });

    const updateCompanyId = await prisma.admin.update({
      where: { id: parseInt(adminId) }, // Changed from adminId to id
      data: {
        companyId: parseInt(company.id),
      },
    });

    res.status(200).json({
      message: "Company Info created successfully",
      company,
      updateCompanyId,
    });
  } catch (error) {
    console.error("Error creating Company Info:", error); // Log detailed error
    res.status(500).json({ error: "Internal server error" });
  }
};

// Update QR code
const updateCompanyInfo = async (req, res) => {
  const {
    mapLink,
    companyName,
    companyAddress,
    companyWebsite,
    industry,
    adminId,
    color,
  } = req.body;

  console.log("Update Company Info", req.body);
  console.log("DATA body", req.body);
  console.log("DATA admin Id", adminId, companyName);
  console.log("File received:", req.file);
  console.log("Logo File Path:", req.file?.path); // Log the file path

  // Prepare image URL only if a file is uploaded
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

  console.log("ImageUrl", imageUrl);

  try {
    const existingCompany = await prisma.company.findUnique({
      where: { adminId: parseInt(adminId) },
    });

    if (!existingCompany) {
      return res
        .status(400)
        .json({ error: "Company Info dosent exists for this Admin Id" });
    }

    const companyData = {
      admin: { connect: { id: parseInt(adminId) } },
    };

    console.log("CompanyData", companyData);

    const fieldsToUpdate = {
      mapLink,
      companyName,
      companyAddress,
      companyWebsite,
      industry,
      color,
    };

    Object.keys(fieldsToUpdate).forEach((key) => {
      if (fieldsToUpdate[key]) {
        companyData[key] = fieldsToUpdate[key];
      }
    });

    // Include file details only if a file is uploaded
    if (imageUrl) {
      companyData.companylogoFileName = req.file.originalname;
      companyData.companylogoFilePath = imageUrl;
    }

    const companyUpdate = await prisma.company.update({
      where: { adminId: parseInt(adminId) },
      data: companyData,
    });

    res
      .status(200)
      .json({ message: "Company Info updated successfully", companyUpdate });
  } catch (error) {
    console.error("Error updating Company Info:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get QR Code
const getCompanyInfo = async (req, res) => {
  const { adminId } = req.params;
  console.log("AdminId from request params:", adminId);

  // Ensure adminId is parsed as an integer
  const parsedAdminId = parseInt(adminId);

  if (isNaN(parsedAdminId)) {
    return res.status(400).json({ error: "Invalid Admin ID" });
  }

  try {
    const companyInfo = await prisma.company.findUnique({
      where: {
        adminId: parsedAdminId,
      },
    });

    if (!companyInfo) {
      return res.status(404).json({ error: "Company Info not found" });
    }

    res.status(200).json(companyInfo);
  } catch (error) {
    console.error("Error fetching Company Info:", error);
    res.status(500).json({ error: "Failed to fetch Company Info" });
  }
};

module.exports = {
  upload,
  createCompanyInfo,
  updateCompanyInfo,
  getCompanyInfo,
};
