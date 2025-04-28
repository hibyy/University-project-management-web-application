const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const isLeader = async (req, res, next) => {
  try {
    const userId = req.user.userId; // From token
    const equipeIdFromToken = req.user.equipeId; // Getting equipeId from the token

    // If no equipeId is available in the token, return an error
    if (!equipeIdFromToken) {
      return res.status(400).json({ error: "You are not yet in a team." });
    }

    // Check the student in the specified team (from token)
    const student = await prisma.etudiant.findUnique({
      where: { id: userId },
      select: {
        equipeId: true,
        chefEquipe: true,
      },
    });

    // If the student doesn't exist or is not the leader of the team, return an error
    if (!student || student.equipeId !== equipeIdFromToken || !student.chefEquipe) {
      return res
        .status(403)
        .json({ error: "You are not the leader of this team" });
    }

    next(); // Proceed to the next middleware if the check passes
  } catch (error) {
    console.error("Error in isLeader middleware:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = isLeader;
