const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const createService = async (req, res) => {
  const {
    introduction,
    serviceName1,
    serviceName2,
    serviceName3,
    serviceName4,
    serviceName5,
    serviceName6,
    serviceName7,
    serviceName8,
    serviceName9,
    serviceName10,
    userId,
  } = req.body;

  const cardId = null;

  try {
    const existingService = await prisma.service.findUnique({
      where: { userId: parseInt(userId) },
    });

    if (existingService) {
      return res.status(400).json({ error: "Service already exist" });
    }

    const newService = await prisma.service.create({
      data: {
        introduction: introduction,
        serviceName1: serviceName1,
        serviceName2: serviceName2,
        serviceName3: serviceName3,
        serviceName4: serviceName4,
        serviceName5: serviceName5,
        serviceName6: serviceName6,
        serviceName7: serviceName7,
        serviceName8: serviceName8,
        serviceName9: serviceName9,
        serviceName10: serviceName10,
        ...(cardId
          ? { businessCard: { connect: { id: parseInt(cardId) } } }
          : {}),
        ...(userId ? { user: { connect: { id: parseInt(userId) } } } : {}),
      },
    });

    res
      .status(201)
      .json({ message: "Service is Created Successfully", newService });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create Service" });
  }
};

const createTeamService = async (req, res) => {
  const {
    introduction,
    serviceName1,
    serviceName2,
    serviceName3,
    serviceName4,
    serviceName5,
    serviceName6,
    serviceName7,
    serviceName8,
    serviceName9,
    serviceName10,
    cardId,
  } = req.body;

  const userId = null;

  try {
    const existingService = await prisma.service.findUnique({
      where: {
        businessCardId: parseInt(cardId),
      },
    });

    if (existingService) {
      return res.status(400).json({ error: "Team Service already exist" });
    }

    const newService = await prisma.service.create({
      data: {
        introduction: introduction,
        serviceName1: serviceName1,
        serviceName2: serviceName2,
        serviceName3: serviceName3,
        serviceName4: serviceName4,
        serviceName5: serviceName5,
        serviceName6: serviceName6,
        serviceName7: serviceName7,
        serviceName8: serviceName8,
        serviceName9: serviceName9,
        serviceName10: serviceName10,
        ...(cardId
          ? { businessCard: { connect: { id: parseInt(cardId) } } }
          : {}),
        ...(userId ? { user: { connect: { id: parseInt(userId) } } } : {}),
      },
    });

    console.log("TEAM SERVICE CREATE SUCCESSFULLT", newService);
    return res
      .status(200)
      .json({ message: "Team Service is Created Successfully", newService });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create Team Service" });
  }
};

const updateService = async (req, res) => {
  const {
    introduction,
    serviceName1,
    serviceName2,
    serviceName3,
    serviceName4,
    serviceName5,
    serviceName6,
    serviceName7,
    serviceName8,
    serviceName9,
    serviceName10,
    userId,
  } = req.body;

  try {
    // Check if the AboutMe record exists before updating
    const existingService = await prisma.service.findFirst({
      where: { userId: parseInt(userId) },
    });

    if (!existingService) {
      return res.status(404).json({ error: "Service not found" });
    }

    const updateService = await prisma.service.update({
      where: {
        userId: parseInt(userId),
      },
      data: {
        introduction: introduction,
        serviceName1: serviceName1,
        serviceName2: serviceName2,
        serviceName3: serviceName3,
        serviceName4: serviceName4,
        serviceName5: serviceName5,
        serviceName6: serviceName6,
        serviceName7: serviceName7,
        serviceName8: serviceName8,
        serviceName9: serviceName9,
        serviceName10: serviceName10,
      },
    });

    res
      .status(201)
      .json({ message: "Service is Updated Successfully", updateService });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update Service" });
  }
};

const updateTeamService = async (req, res) => {
  const {
    introduction,
    serviceName1,
    serviceName2,
    serviceName3,
    serviceName4,
    serviceName5,
    serviceName6,
    serviceName7,
    serviceName8,
    serviceName9,
    serviceName10,
    cardId,
  } = req.body;

  try {
    // Check if the AboutMe record exists before updating
    const existingService = await prisma.service.findFirst({
      where: {
        businessCardId: parseInt(cardId),
      },
    });

    if (!existingService) {
      return res.status(404).json({ error: "Service not found" });
    }

    const updateService = await prisma.service.update({
      where: {
        businessCardId: parseInt(cardId),
      },
      data: {
        introduction: introduction,
        serviceName1: serviceName1,
        serviceName2: serviceName2,
        serviceName3: serviceName3,
        serviceName4: serviceName4,
        serviceName5: serviceName5,
        serviceName6: serviceName6,
        serviceName7: serviceName7,
        serviceName8: serviceName8,
        serviceName9: serviceName9,
        serviceName10: serviceName10,
      },
    });

    res
      .status(201)
      .json({ message: "Service is Updated Successfully", updateService });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update Service" });
  }
};

const getService = async (req, res) => {
  const { userId } = req.params;

  console.log("AboutMeId", req.params);

  try {
    const getServiceInfo = await prisma.service.findUnique({
      where: { userId: parseInt(userId) },
    });

    if (!getServiceInfo) {
      return res.status(404).json({ error: "Service not found" });
    }

    res.status(200).json(getServiceInfo);
  } catch (error) {
    console.log("ERROR IN GET SERVICE", error);
    res.status(500).json({ error: "Failed to fetch service" });
  }
};

const getTeamService = async (req, res) => {
  const { cardId } = req.params;

  console.log("CardData", req.params, cardId);
  //console.log("CardData.cardData", cardData.cardData);

  try {
    const getTeamServiceInfo = await prisma.service.findUnique({
      where: {
        businessCardId: parseInt(cardId),
      },
    });

    if (!getTeamServiceInfo) {
      return res.status(404).json({ error: "Team Service not found" });
    }

    res.status(200).json(getTeamServiceInfo);
  } catch (error) {
    console.log("ERROR IN GET TEAM SERVICE", error);
    res.status(500).json({ error: "Failed to fetch TEAM Service" });
  }
};

module.exports = {
  getService,
  createService,
  updateService,
  getTeamService,
  createTeamService,
  updateTeamService,
};
