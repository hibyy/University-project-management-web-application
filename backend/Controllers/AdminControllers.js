const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const asyncHandler = require('express-async-handler');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USERNAME,
    pass: process.env.EMAIL_PASSWORD,
  },
});

const getSujets = asyncHandler(async (req, res) => {
  const sujets = await prisma.Sujet.findMany();
  res.json(sujets);
});

const validateSujet = asyncHandler(async (req, res) => {
  const { action, id } = req.params; // ✅ Ensure both are extracted correctly
  const { reason } = req.body;

  if (!["validate", "reject"].includes(action)) {
    return res.status(400).json({ error: "Invalid action" });
  }

  const status = action === "validate" ? "accepted" : "rejected";

  try {
    const sujet = await prisma.Sujet.update({
      where: { id: parseInt(id) }, // ✅ Ensure `id` is an integer
      data: { status },
    });

    const enseignant = await prisma.Enseignant.findUnique({
      where: { id: sujet.enseignantId },
      select: { email: true },
    });

    if (!enseignant) {
      return res.status(404).json({ error: "Enseignant not found" });
    }

    // Send notification email
    await transporter.sendMail({
      from: process.env.EMAIL_USERNAME,
      to: enseignant.email,
      subject: `Sujet ${status}`,
      text: `Your sujet has been ${status}.${reason ? " Reason: " + reason : ""}`,
    });

    res.json({ message: `Sujet ${status} successfully`, sujet });
  } catch (error) {
    console.error("Error updating sujet:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


const getAcceptedSujets = asyncHandler(async (req, res) => {
  const sujets = await prisma.Sujet.findMany({ where: { status: 'accepted' } });
  res.json(sujets);
});

module.exports = { getSujets, validateSujet, getAcceptedSujets };