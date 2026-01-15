const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const path = require("path"); // Add this line to import the path module
const fs = require("fs"); // Make sure the 'fs' module is also imported if you are using it

const getPublicData = async (req, res) => {
  const { username } = req.params;

  console.log("Username", username);
  try {
    const user = await prisma.user.findUnique({
      where: { username: req.params.username },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Fetch related data with null checks
    const about = await prisma.aboutMe.findUnique({
      where: { userId: user.id },
    });

    const service = user
      ? await prisma.service.findUnique({
          where: { userId: user.id },
        })
      : null;

    const contact = user
      ? await prisma.contact.findUnique({
          where: { userId: user.id },
        })
      : null;

    const qrCode = user
      ? await prisma.qRCode.findUnique({
          where: { userId: user.id },
        })
      : null;

    const profilePicture = user
      ? await prisma.profilePicture.findUnique({
          where: { userId: user.id },
        })
      : null;

    // If 'aboutMe' doesn't exist, return empty/default data
    const publicUserData = {
      users: {
        email: user.email,
        name: user.name,
        paymentStatus: user.paymentStatus,
        phoneno: user.phoneno,
        username: user.username,
      },
      abouts: about
        ? {
            introduction: about.introduction,
            companyName: about.companyName,
            companyAddress: about.companyAddress,
            designation: about.designation,
            color: about.color,
          }
        : {},
      services: service
        ? {
            serviceIntroduction: service.introduction,
            serviceName1: service.serviceName1,
            serviceName2: service.serviceName2,
            serviceName3: service.serviceName3,
            serviceName4: service.serviceName4,
            serviceName5: service.serviceName5,
            serviceName6: service.serviceName6,
            serviceName7: service.serviceName7,
            serviceName8: service.serviceName8,
            serviceName9: service.serviceName9,
            serviceName10: service.serviceName10,
          }
        : {},
      contacts: contact
        ? {
            mapLink: contact.mapLink,
            instagram: contact.instagram,
            facebook: contact.facebook,
            indeed: contact.indeed,
            twitter: contact.twitter,
            website: contact.website,
          }
        : {},
      qrcodes: qrCode
        ? {
            qrCodeFileName: qrCode.fileName,
            qrCodeFilePath: qrCode.filePath,
            qrCodeUpi: qrCode.upiId,
          }
        : {},
      profileimages: profilePicture
        ? {
            logoFileName: profilePicture.logoFileName,
            logoFilePath: profilePicture.logoFilePath,
            pfpFileName: profilePicture.pfpFileName,
            pfpFilePath: profilePicture.pfpFilePath,
          }
        : {},
    };

    console.log("Public data", publicUserData);

    return res.json({ userData: publicUserData });
  } catch (error) {
    console.error("Error in getPublicData:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getPublicAdminData = async (req, res) => {
  const { username } = req.params;
  const { adminId } = req.body; // Extract adminId from query instead of body

  console.log("Username Admin:", username);
  console.log("Admin ID:", adminId);

  const parsedAdminId = Number(adminId); // Convert to number

  if (isNaN(parsedAdminId)) {
    return res.status(400).json({ message: "Invalid Admin ID" });
  }

  try {
    if (!adminId) {
      return res.status(400).json({ message: "Admin ID is missing" });
    }

    const admin = await prisma.admin.findUnique({
      where: { id: parsedAdminId },
      include: {
        businessCards: {
          include: {
            service: true,
            qrCode: true,
            contact: true,
            profilePicture: true,
            vcf: true,
          },
        },
      },
    });

    const companyData = await prisma.company.findUnique({
      where: { adminId: parseInt(adminId) },
    });

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    const filteredBusinessCards = admin.businessCards.filter(
      (card) => card.username === username
    );

    // ⚡ Check if businessCards is empty and send 302 status
    if (filteredBusinessCards.length === 0) {
      return res.status(301).json({
        message: "No business card data found for this username.",
        redirectUrl: "/not-found", // Frontend can use this URL to redirect
      });
    }

    const publicUserData = {
      user: {
        email: admin.email,
        name: admin.name,
        paymentStatus: admin.paymentStatus,
        phoneno: admin.phoneno,
        username: admin.username,
      },
      company: {
        mapLink: companyData.mapLink,
        companyName: companyData.companyName,
        companyAddress: companyData.companyAddress,
        companyWebsite: companyData.companyWebsite,
        industry: companyData.industry,
        companylogoFileName: companyData.companylogoFileName,
        companylogoFilePath: companyData.companylogoFilePath,
        color: companyData.color,
      },
      businessCards: filteredBusinessCards.map((card) => ({
        id: card.id,
        name: card.name,
        username: card.username,
        email: card.email,
        phoneno: card.phoneno,
        designation: card.designation,
        department: card.department,
        introduction: card.introduction,
        service: card.service
          ? {
              introduction: card.service.introduction,
              serviceName1: card.service.serviceName1,
              serviceName2: card.service.serviceName2,
              serviceName3: card.service.serviceName3,
              serviceName4: card.service.serviceName4,
              serviceName5: card.service.serviceName5,
              serviceName6: card.service.serviceName6,
              serviceName7: card.service.serviceName7,
              serviceName8: card.service.serviceName8,
              serviceName9: card.service.serviceName9,
              serviceName10: card.service.serviceName10,
            }
          : {},
        qrCode: card.qrCode
          ? {
              qrCodeFileName: card.qrCode.fileName,
              qrCodeFilePath: card.qrCode.filePath,
              qrCodeUpi: card.qrCode.upiId,
            }
          : {},
        contacts: card.contact
          ? {
              mapLink: card.contact.mapLink,
              instagram: card.contact.instagram,
              facebook: card.contact.facebook,
              indeed: card.contact.indeed,
              twitter: card.contact.twitter,
              website: card.contact.website,
            }
          : {},
        profilePicture: card.profilePicture
          ? {
              logoFileName: card.profilePicture.logoFileName,
              logoFilePath: card.profilePicture.logoFilePath,
              pfpFileName: card.profilePicture.pfpFileName,
              pfpFilePath: card.profilePicture.pfpFilePath,
            }
          : {},
      })),
    };

    console.log("Public Admin data:", publicUserData);
    return res.json({ adminData: publicUserData });
  } catch (error) {
    console.error("Error in getPublicAdminData:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// Separate endpoint for downloading the VCF file
const getPublicVcfData = async (req, res) => {
  const { username } = req.params; // Extract username

  // Use a correct file path inside the protected directory
  const vcfFilePath = path.resolve(
    __dirname,
    "..",
    "vcf",
    "vcf_contact",
    `${username}.vcf`
  );
  console.log("VCF file path:", vcfFilePath); // Check the generated path

  // Check if the file exists
  if (!fs.existsSync(vcfFilePath)) {
    console.error("VCF file not found:", vcfFilePath);
    return res.status(404).send("VCF file not found.");
  }

  // Send the file for download
  res.download(vcfFilePath, `${username}.vcf`, (err) => {
    if (err) {
      console.error("Error in downloading VCF file:", err);
      return res.status(500).send("Could not download the file.");
    }
  });
};

const getPublicAdminVcfData = async (req, res) => {
  const { companyName, username } = req.params; // Extract companyName and username

  // Sanitize the companyName and username to handle spaces, special characters, etc.
  const sanitizedCompanyName = companyName.replace(/\s+/g, "_"); // Replace spaces with underscores
  const sanitizedUsername = username.replace(/\s+/g, "_"); // Replace spaces with underscores

  // Construct the correct file path
  const vcfFilePath = path.resolve(
    __dirname,
    "..",
    "vcf",
    "vcf_contact",
    `${sanitizedCompanyName}_${sanitizedUsername}.vcf` // Concatenate with sanitized names
  );

  console.log("VCF file path:", vcfFilePath); // Check the generated path

  // Check if the file exists
  if (!fs.existsSync(vcfFilePath)) {
    console.error("VCF file not found:", vcfFilePath);
    return res.status(404).send("VCF file not found.");
  }

  // Send the file for download
  res.download(
    vcfFilePath,
    `${sanitizedCompanyName}_${sanitizedUsername}.vcf`,
    (err) => {
      if (err) {
        console.error("Error in downloading VCF file:", err);
        return res.status(500).send("Could not download the file.");
      }
    }
  );
};

module.exports = {
  getPublicData,
  getPublicVcfData,
  getPublicAdminData,
  getPublicAdminVcfData,
};
