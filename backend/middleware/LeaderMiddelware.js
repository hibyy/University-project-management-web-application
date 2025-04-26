const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const isLeader = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    let equipeId;

    // If equipeId is in params (team modification routes)
    if (req.params.equipeId) {
      equipeId = parseInt(req.params.equipeId);
    }
    // For project related routes where we need to get equipeId from projectId
    else if (req.projectId) {
      const project = await prisma.projet.findUnique({
        where: { id: req.projectId },
        select: { equipeId: true },
      });

      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      equipeId = project.equipeId;
    } else {
      return res
        .status(400)
        .json({ error: "Missing team or project reference" });
    }

    const student = await prisma.etudiant.findUnique({
      where: { id: userId },
      select: {
        equipeId: true,
        chefEquipe: true,
      },
    });

    if (!student || student.equipeId !== equipeId || !student.chefEquipe) {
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
