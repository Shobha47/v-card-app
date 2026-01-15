const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const AdminDashboard = async (req, res) => {
  try {
    if (!req.adminId) {
      console.error("Admin ID is missing in the request");
      return res.status(400).json({ message: "Admin ID is required" });
    }

    const adminId = req.adminId; // Assuming `req.userId` is set by the middleware

    console.log("Req.adminId", adminId);

    const adminInfo = await prisma.admin.findUnique({
      where: { id: adminId },
      select: {
        id: true,
        name: true,
        email: true,
        phoneno: true,
        username: true,
        paymentId: true,
        phoneVerified: true,
        role: true,
      }, // Select only the required fields
    });

    if (!adminInfo) {
      console.log("Admin Not Found");
      return res.status(404).json({ message: "Admin not found" });
    }

    // let aboutInfo = null;
    // if(userInfo.id) {
    //      aboutInfo = await prisma.aboutMe.findUnique({
    //         where: {
    //             userId: parseInt(userInfo.id)
    //         }
    //     })
    // }

    console.log("admin Data", adminInfo);
    console.log("Admin Role", adminInfo.role);

    return res.status(200).json({ message: "Admin data", admin: adminInfo });
  } catch (error) {
    console.error("Error in AdminDashboard:", error);
    res.status(500).send("Error in fetching admin data");
  }
};

module.exports = {
  AdminDashboard,
};
