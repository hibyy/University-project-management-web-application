const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const isEncadrant = async (req, res, next) => {
  const { projetId } = req.params;
  
  // Convertir projetId en entier
  const projetIdInt = parseInt(projetId);
  
  // Check if the user is an encadrant for the given project
  const projet = await prisma.projet.findUnique({
    where: {
      id: projetIdInt
    },
    select: {
      encadrantId: true
    }
  });

  // Reste de ton code...
}

module.exports = isEncadrant;
