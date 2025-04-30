const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const isLeader = async (req, res, next) => {
  try {
    const userId = req.user.userId; // From token
    // Si equipeId est dans les params (routes de modification d'équipe)
    if (req.params.equipeId) {
      equipeId = parseInt(req.params.equipeId);
    }
    // Pour les routes liées aux projets où nous devons obtenir equipeId à partir de projectId
    else if (req.params.projectId) {
      // Changed from req.projectId to req.params.projectId
      const project = await prisma.projet.findUnique({
        where: { id: parseInt(req.params.projectId) }, // Added parseInt
        select: { equipeId: true },
      });

      if (!project) {
        return res.status(404).json({
          message: "Projet non trouvé",
        });
      }
      equipeId = project.equipeId;
    } else {
      return res.status(400).json({
        message: "Référence d'équipe ou de projet manquante",
      });
    }

    // Vérification du chef d'équipe
    const student = await prisma.etudiant.findUnique({
      where: { id: userId },
      select: {
        equipeId: true,
        chefEquipe: true,
      },
    });

    if (!student || student.equipeId !== equipeId || !student.chefEquipe) {
      return res.status(403).json({
        message: "Vous n'êtes pas le chef de cette équipe",
      });
    }

    next(); // Proceed to the next middleware if the check passes
  } catch (error) {
    console.error("Error in isLeader middleware:", error);
    return res.status(500).json({
      message: "Erreur serveur interne",
    });
  }
};

module.exports = isLeader;
