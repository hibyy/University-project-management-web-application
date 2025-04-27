const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const isEncadrant = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { projectId } = req.params;

    // Check if the user is an encadrant for the given project
    const encadrant = await prisma.projet.findUnique({
      where: { id: parseInt(projectId) },
      select: {
        encadrantId: true,
      },
    });

    if (!encadrant || encadrant.encadrantId !== userId) {
      return res.status(403).json({ message: "You are not authorized" });
    }

    next();
  } catch (error) {
    console.error("Error in isEncadrant middleware:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = isEncadrant;
