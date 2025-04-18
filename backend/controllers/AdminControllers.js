const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const asyncHandler = require("express-async-handler");
const sendEmail = require("../outilles/email");

const getSujets = asyncHandler(async (req, res) => {
  const sujets = await prisma.Sujet.findMany();
  res.json(sujets);
});

const validateSujet = asyncHandler(async (req, res) => {
  const { action, id } = req.params;
  const { reason } = req.body;

  if (!["validate", "reject"].includes(action)) {
    return res.status(400).json({ error: "Invalid action" });
  }

  const status = action === "validate" ? "accepted" : "rejected";

  try {
    // Update the subject status and include the owner (Enseignant or Entreprise)
    const sujet = await prisma.Sujet.update({
      where: { id: parseInt(id) },
      data: { status },
      include: { Enseignant: true, Entreprise: true },
    });

    // Determine the recipient email (either Enseignant or Entreprise)
    let email = sujet.enseignantId
      ? sujet.Enseignant?.email
      : sujet.Entreprise?.email;

    if (!email) {
      return res.status(404).json({ error: "Subject owner not found" });
    }
    await sendEmail({
      email,
      subject: `Subject ${status}`,
      message: `Your subject "${sujet.titre}" has been ${status}.${
        reason ? " Reason: " + reason : ""
      }`,
    });

    res.json({ message: `Subject ${status} successfully`, sujet }); // ✅ FIXED
  } catch (error) {
    console.error("Error validating subject:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

const getAcceptedSujets = asyncHandler(async (req, res) => {
  const sujets = await prisma.Sujet.findMany({ where: { status: "accepted" } });
  res.json(sujets);
});

module.exports = { getSujets, validateSujet, getAcceptedSujets };
