// contactController.js
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const createContact = async (req, res) => {
  const { userId, mapLink, instagram, indeed, twitter, facebook, website } =
    req.body;

  const cardId = null;

  try {
    const existingContact = await prisma.contact.findUnique({
      where: { userId: parseInt(userId) },
    });

    if (existingContact) {
      return res
        .status(400)
        .json({ error: "User already has an Contact record" });
    }

    const contact = await prisma.contact.create({
      data: {
        mapLink,
        instagram,
        indeed,
        twitter,
        facebook,
        website,
        ...(cardId
          ? { businessCard: { connect: { id: parseInt(cardId) } } }
          : {}),
        ...(userId ? { user: { connect: { id: parseInt(userId) } } } : {}),
      },
    });
    res.status(201).json({ message: "Contact Successfully Created", contact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create Contact" });
  }
};

const createTeamContact = async (req, res) => {
  const {
    cardData,
    cardId,
    mapLink,
    instagram,
    indeed,
    twitter,
    facebook,
    website,
  } = req.body;

  const userId = null;

  console.log("CARDDATA", cardData, cardId);

  try {
    const existingContact = await prisma.contact.findUnique({
      where: {
        businessCardId: parseInt(cardId),
      },
    });

    if (existingContact) {
      return res
        .status(400)
        .json({ error: "User already has an Team Contact record" });
    }

    const contact = await prisma.contact.create({
      data: {
        mapLink,
        instagram,
        indeed,
        twitter,
        facebook,
        website,
        ...(cardId
          ? { businessCard: { connect: { id: parseInt(cardId) } } }
          : {}),
        ...(userId ? { user: { connect: { id: userId } } } : {}),
      },
    });
    console.log("TEAM CONTACT CREATE SUCCESSFULLT", contact);
    return res
      .status(201)
      .json({ message: "Team Contact Successfully Created", contact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create Team Contact" });
  }
};

const updateContact = async (req, res) => {
  const { userId, mapLink, instagram, indeed, twitter, facebook, website } =
    req.body;

  try {
    // Check if the AboutMe record exists before updating
    const existingContact = await prisma.contact.findUnique({
      where: { userId: parseInt(userId) },
    });

    if (!existingContact) {
      return res.status(404).json({ error: "Service not found" });
    }
    const updateContact = await prisma.contact.update({
      where: {
        userId: userId,
      },
      data: { mapLink, instagram, indeed, twitter, facebook, website },
    });
    res.json({ message: "Contact Successfully Updated", updateContact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update Contact" });
  }
};

const updateTeamContact = async (req, res) => {
  const {
    cardData,
    cardId,
    mapLink,
    instagram,
    indeed,
    twitter,
    facebook,
    website,
  } = req.body;
  //const { cardId } = req.params;

  console.log("get Contact Data ", cardData, cardId);
  try {
    // Check if the AboutMe record exists before updating
    const existingContact = await prisma.contact.findUnique({
      where: {
        businessCardId: parseInt(cardId),
      },
    });

    if (!existingContact) {
      return res.status(404).json({ error: "Service not found" });
    }
    const updateContact = await prisma.contact.update({
      where: {
        businessCardId: cardId,
      },
      data: { mapLink, instagram, indeed, twitter, facebook, website },
    });
    res.json({ message: "Team Contact Successfully Updated", updateContact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update Team Contact" });
  }
};

const getContactById = async (req, res) => {
  const { userId } = req.params;
  console.log("AboutMeId", req.params);

  try {
    const contact = await prisma.contact.findUnique({
      where: { userId: parseInt(userId) },
    });

    if (!contact) {
      return res.status(404).json({ error: "Service not found" });
    }

    res.status(200).json(contact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch Contact" });
  }
};

const getTeamContactById = async (req, res) => {
  const { cardId } = req.params;
  console.log("cardData", req.params);

  try {
    const contact = await prisma.contact.findUnique({
      where: {
        businessCardId: parseInt(cardId),
      },
    });

    if (!contact) {
      return res.status(404).json({ error: "Service not found" });
    }

    res.status(200).json(contact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch Contact" });
  }
};

module.exports = {
  createContact,
  updateContact,
  getContactById,
  createTeamContact,
  getTeamContactById,
  updateTeamContact,
};
