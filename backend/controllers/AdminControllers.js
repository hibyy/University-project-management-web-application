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
  const { action } = req.params;
  const { reason } = req.body;
  const status = action === 'validate' ? 'accepted' : 'rejected';

  const sujet = await prisma.Sujet.update({
    where: { id: parseInt(req.params.id) },
    data: { status },
  });


  const enseignant = await prisma.Enseignant.findUnique({
    where: { id: sujet.enseignantId },
    select: { email: true },
  });

  // Send notification email
  await transporter.sendMail({
    from: process.env.EMAIL_USERNAME,
    to: enseignant.email,
    subject: `Sujet ${status}`,
    text: `Your sujet has been ${status}.${reason ? ' Reason: ' + reason : ''}`,
  });

  res.json(sujet);
});


const getAcceptedSujets = asyncHandler(async (req, res) => {
  const sujets = await prisma.Sujet.findMany({ where: { status: 'accepted' } });
  res.json(sujets);
});

module.exports = { getSujets, validateSujet, getAcceptedSujets };