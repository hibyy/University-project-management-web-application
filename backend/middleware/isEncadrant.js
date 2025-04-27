const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const isEncadrant = async (req, res, next) => {
  try {
    const { projetId } = req.params;
    const { userId } = req.user;
    
    // Convertir projetId en entier
    const projetIdInt = parseInt(projetId);
    
    // Vérifier que projetIdInt est un nombre valide
    if (isNaN(projetIdInt)) {
      return res.status(400).json({ message: "ID de projet invalide" });
    }
    
    // Utiliser findFirst au lieu de findUnique pour éviter les problèmes
    const projet = await prisma.projet.findFirst({
      where: {
        id: projetIdInt
      },
      select: {
        encadrantId: true
      }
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