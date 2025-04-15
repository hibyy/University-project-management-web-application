const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const isLeader = async (req, res, next) => {
  try {
    const { equipeId } = req.params;
    const userId = req.user.userId;

    const student = await prisma.etudiant.findUnique({
      where: { id: userId },
      select: {
        equipeId: true,
        chefEquipe: true,
      },
    });

    if (
      !student ||
      student.equipeId !== parseInt(equipeId) ||
      !student.chefEquipe
    ) {
      return res
        .status(403)
        .json({ error: "You are not the leader of this team" });
    }

    next();
  } catch (error) {
    console.error("Error in isLeader middleware:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = isLeader;
