const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const UserDashboard = async (req, res) => {
    try {
        if (!req.userId) {
            console.error("User ID is missing in the request");
            return res.status(400).json({ message: "User ID is required" });
        }
        
        const userId = req.userId; // Assuming `req.userId` is set by the middleware

        console.log("Req.UserId", userId);

        const userInfo = await prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, name: true, email: true, phoneno: true, username: true, paymentId: true, phoneVerified: true} // Select only the required fields
        });

        if (!userInfo) {
            console.log('User not found');
            return res.status(404).json({ message: 'User not found' }); 
        }
        

        let aboutInfo = null;
        if(userInfo.id) {
             aboutInfo = await prisma.aboutMe.findUnique({
                where: {
                    userId: parseInt(userInfo.id)
                }
            })
        }
    
        console.log("User Data", userInfo) 

        return res.status(200).json({ message: "User data", user: userInfo});
        
    } catch (error) {
        console.error('Error in UserDashboard:', error);
        res.status(500).send("Error in fetching user data");
    }  
};

module.exports = {  
    UserDashboard
};
