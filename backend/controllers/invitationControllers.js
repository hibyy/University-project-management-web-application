const { PrismaClient, InvitationStatus } = require('@prisma/client');
const prisma = new PrismaClient();

// Envoi d’invitations
exports.sendInvitations = async (req, res) => {
  const { senderId, equipeId } = req.body;

  try {
    const equipe = await prisma.equipe.findUnique({
      where: { id: equipeId },
      include: { etudiants: true }
    });

    if (!equipe) return res.status(404).json({ message: "Equipe not found" });

    for (const member of equipe.etudiants) {
      if (member.id !== senderId) {
        await prisma.invitation.create({
          data: {
            senderId,
            receiverId: member.id,
            equipeId,
            status: InvitationStatus.PENDING
          }
        });
      }
    }

    res.status(200).json({ message: "Invitations sent" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Accepter une invitation
exports.acceptInvitation = async (req, res) => {
  const { invitationId } = req.body;
  const chefId = req.user.userId;

  try {
    const invitation = await prisma.invitation.findUnique({
      where: { id: invitationId },
      include: { equipe: { include: { etudiants: true } } }
    });

    if (!invitation) return res.status(404).json({ message: "Invitation not found" });

    await prisma.invitation.update({
      where: { id: invitationId },
      data: { status: InvitationStatus.ACCEPTED }
    });

    await prisma.etudiant.update({
      where: { id: invitation.senderId },
      data: { equipeId: invitation.equipeId }
    });

    await prisma.invitation.deleteMany({
      where: {
        senderId: invitation.senderId,
        status: InvitationStatus.PENDING,
        id: { not: invitationId }
      }
    });

    res.status(200).json({ message: "Invitation accepted and student added" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Rejeter une invitation
exports.rejectInvitation = async (req, res) => {
  const { invitationId } = req.body;
  const chefId = req.user.userId;

  try {
    const invitation = await prisma.invitation.findUnique({ where: { id: invitationId } });

    if (!invitation) return res.status(404).json({ message: "Invitation not found" });

    await prisma.invitation.update({
      where: { id: invitationId },
      data: { status: InvitationStatus.REJECTED }
    });

    res.status(200).json({ message: "Invitation rejected" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.getMyNotifications = async (req, res) => {
  const { studentId } = req.params;

  try {
    const invitations = await prisma.invitation.findMany({
      where: {
        receiverId: studentId,
        status: InvitationStatus.PENDING
      },
      include: {
        sender: true,
        equipe: true
      }
    });

    res.status(200).json(invitations);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
