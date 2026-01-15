const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const fs = require("fs");
const path = require("path");

// Function to ensure the directory exists
const ensureDirectoryExists = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

const createVcf = async (req, res) => {
  const { userId } = req.params; // Get the aboutMeId from the URL
  const { username } = req.query;
  const { name, phone, email, company } = req.body;

  console.log("username in create vcf", username);
  console.log("PARAMS", req.params, req.query);
  console.log("BODY", req.body);

  // Validate inputs
  if (!name || !phone || !email || !company) {
    const missingFields = [];
    if (!name) missingFields.push("name");
    if (!phone) missingFields.push("phone");
    if (!email) missingFields.push("email");
    if (!company) missingFields.push("company");
    return res.status(400).json({
      message: `Missing required fields: ${missingFields.join(", ")}`,
    });
  }

  // Generate VCF content
  const vcfContent = `BEGIN:VCARD
VERSION:4.0
N:${name};;;
FN:${name}
ORG:${company}
TEL;TYPE=work,voice;VALUE=uri;tel:${phone}
EMAIL:${email}   
REV:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z
END:VCARD`;

  const vcfDir = path.join(__dirname, "vcf_contact"); // Define the directory path
  const vcfFilePath = path.join(vcfDir, `${username}.vcf`); // File path for the VCF

  // Ensure the directory exists
  ensureDirectoryExists(vcfDir);

  // Check if the VCF file already exists
  if (fs.existsSync(vcfFilePath)) {
    console.log("VCF file already exists, updating...");
  }

  // Write the VCF content to the file (create or overwrite)
  fs.writeFile(vcfFilePath, vcfContent, async (err) => {
    if (err) {
      console.error("Error writing VCF file:", err);
      return res
        .status(500)
        .json({ message: "Failed to create/update VCF file." });
    }

    try {
      // Optionally save the VCF data in the database (Prisma)
      const vcfRecord = await prisma.vcf.upsert({
        where: { userId: parseInt(userId) },
        update: { vcfData: vcfContent }, // Update the data if it exists
        create: {
          vcfData: vcfContent,
          userId: parseInt(userId), // Make sure aboutMeId is optional
          businessCardId: null,
        },
      });

      console.log("VCF record saved in database:", vcfRecord);
      res.status(200).json({
        message:
          "VCF file created/updated successfully and saved in the database.",
      });
    } catch (dbError) {
      console.error("Error saving VCF data to the database:", dbError);
      return res
        .status(500)
        .json({ message: "Failed to save VCF data to the database." });
    }
  });
};

const createTeamVcf = async (req, res) => {
  const { name, phone, email, company, cardId, adminId } = req.body;

  console.log("Vcf Req Body data", req.body);

  const userId = null;

  // Validate inputs
  if (!name || !phone || !email || !company) {
    const missingFields = [];
    if (!name) missingFields.push("name");
    if (!phone) missingFields.push("phone");
    if (!email) missingFields.push("email");
    if (!company) missingFields.push("company");
    return res.status(400).json({
      message: `Missing required fields: ${missingFields.join(", ")}`,
    });
  }

  // Generate VCF content
  const vcfContentTeam = `BEGIN:VCARD
VERSION:4.0
N:${name};;;
FN:${name}
ORG:${company}
TEL;TYPE=work,voice;VALUE=uri;tel:${phone}
EMAIL:${email}   
REV:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z
END:VCARD`;

  const getCompanyCardDetails = await prisma.company.findUnique({
    where: { adminId: adminId },
  });

  const getBusinesscard = await prisma.businessCard.findUnique({
    where: { id: parseInt(cardId) },
  });

  // Sanitize company name and username by replacing spaces with underscores
  const sanitizedCompanyName = getCompanyCardDetails.companyName.replace(
    /\s+/g,
    "_"
  );
  const sanitizedUsername = getBusinesscard.username.replace(/\s+/g, "_");

  const vcfDir = path.join(__dirname, "vcf_contact"); // Define the directory path
  const vcfFilePath = path.join(
    vcfDir,
    `${sanitizedCompanyName}_${sanitizedUsername}.vcf`
  ); // File path for the VCF

  // const vcfDir = path.join(__dirname, "vcf_contact"); // Define the directory path
  // const vcfFilePath = path.join(
  //   vcfDir,
  //   `${getCompanyCardDetails.companyName}_${getBusinesscard.username}.vcf`
  // ); // File path for the VCF

  // Ensure the directory exists
  ensureDirectoryExists(vcfDir);

  // Check if the VCF file already exists
  if (fs.existsSync(vcfFilePath)) {
    console.log("VCF file already exists, updating...");
  }

  // Write the VCF content to the file (create or overwrite)
  // Write the VCF content to the file (create or overwrite)
  fs.writeFile(vcfFilePath, vcfContentTeam, async (err) => {
    if (err) {
      console.error("Error writing VCF file:", err);
      return res
        .status(500)
        .json({ message: "Failed to create/update VCF file." });
    }

    console.log("Vcf has been overwritten");

    try {
      // Optionally save the VCF data in the database (Prisma)
      const vcfRecord = await prisma.vcf.upsert({
        where: { businessCardId: parseInt(cardId) },
        update: { vcfData: vcfContentTeam }, // Update the data if it exists
        create: {
          vcfData: vcfContentTeam,
          businessCard: { connect: { id: parseInt(cardId) } }, // Make sure aboutMeId is optional
        },
      });

      console.log("VCF record saved in database:", vcfRecord);
      res.status(200).json({
        message:
          "VCF file created/updated successfully and saved in the database.",
      });
    } catch (dbError) {
      console.error("Error saving VCF data to the database:", dbError);
      return res
        .status(500)
        .json({ message: "Failed to save VCF data to the database." });
    }
  });
};

const getTeamVcf = async (req, res) => {
  const { cardId } = req.params; // Get the aboutMeId from the URL

  const getBusinesscard = await prisma.businessCard.findUnique({
    where: { id: parseInt(cardId) },
    include: {
      admin: true, // Fetch related admin data
    },
  });

  if (!getBusinesscard) {
    return res.status(404).json({ message: "Business card not found." });
  }

  const getCompanyDetails = await prisma.company.findUnique({
    where: { adminId: getBusinesscard.admin.id },
  });

  const getUsername = await prisma.businessCard.findUnique({
    where: { id: parseInt(cardId) },
  });

  console.log("Username in vcf controller:", getCompanyDetails.companyName);
  console.log("Admin details in Vcf:", getBusinesscard.admin);

  console.log("Username in vcf controller", getCompanyDetails.companyName);

  // Sanitize company name and username by replacing spaces with underscores
  const sanitizedCompanyName = getCompanyDetails.companyName.replace(
    /\s+/g,
    "_"
  );
  const sanitizedUsername = getUsername.username.replace(/\s+/g, "_");

  const vcfFilePath = path.join(
    __dirname,
    "vcf_contact",
    `${sanitizedCompanyName}_${sanitizedUsername}.vcf`
  ); // Assuming your files are named like 'contact_1.vcf'

  // Check if the file exists
  if (!fs.existsSync(vcfFilePath)) {
    console.error("VCF file not found:", vcfFilePath);
    return res.status(404).send("VCF file not found.");
  }

  res.download(vcfFilePath, (err) => {
    if (err) {
      console.error("Error in downloading VCF file:", err);
      return res.status(500).send("Could not download the file.");
    }
  });

  console.log("VCF file path:", vcfFilePath);
};

const getVcf = (req, res) => {
  const { userId } = req.params; // Get the aboutMeId from the URL
  const { username } = req.query;
  console.log("Username in vcf controller", username);
  const vcfFilePath = path.join(__dirname, "vcf_contact", `${username}.vcf`); // Assuming your files are named like 'contact_1.vcf'

  // Check if the file exists
  if (!fs.existsSync(vcfFilePath)) {
    console.error("VCF file not found:", vcfFilePath);
    return res.status(404).send("VCF file not found.");
  }

  res.download(vcfFilePath, (err) => {
    if (err) {
      console.error("Error in downloading VCF file:", err);
      return res.status(500).send("Could not download the file.");
    }
  });

  console.log("VCF file path:", vcfFilePath);
  console.log("VCF file path:", req.query);
};

module.exports = {
  createVcf,
  getVcf,
  createTeamVcf,
  getTeamVcf,
};
