// filepath: c:\Users\WINDOWS\Gestion_Projets\backend\middleware\isEncadrant.js
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const isEncadrant = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { projectId } = req.params;

    // Vérifier si projectId est fourni
    if (!projectId) {
      return res.status(400).json({ message: "Project ID is required" });
    }

    // Convertir projectId en entier
    const projectIdInt = parseInt(projectId, 10);
    if (isNaN(projectIdInt)) {
      return res.status(400).json({ message: "Invalid project ID" });
    }

    // Vérifier si l'utilisateur est l'encadrant du projet
    const projet = await prisma.projet.findUnique({
      where: { id: projectIdInt },
      select: {
        encadrantId: true,
      },
    });

    if (!projet) {
      return res.status(404).json({ message: "Projet non trouvé" });
    }

    if (projet.encadrantId !== userId) {
      return res.status(403).json({ message: "Vous n'êtes pas l'encadrant de ce projet" });
    }

    next();
  } catch (error) {
    console.error("Error in isEncadrant middleware:", error);
    return res.status(500).json({ message: "Erreur interne du serveur" });
  }
};

module.exports = isEncadrant;