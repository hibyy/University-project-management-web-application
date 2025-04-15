const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.createEquipe = async (req, res) => {
  try {
    const { userId } = req.user;

    // Find student and get their niveau and specialite
    const student = await prisma.etudiant.findUnique({
      where: { id: userId },
      select: {
        id: true,
        equipeId: true,
        niveau: true,
        specialite: true,
      },
    });

    // Check if student is not already in a team
    if (student.equipeId !== null) {
      return res
        .status(400)
        .json({ error: "You are already a member of a team" });
    }

    // Create new team using student's niveau and specialite
    const newTeam = await prisma.equipe.create({
      data: {
        niveau: student.niveau,
        specialite: student.specialite,
        etudiants: {
          connect: { id: userId },
        },
        status: "INCOMPLET",
      },
    });

    // Update student as team leader
    await prisma.etudiant.update({
      where: { id: userId },
      data: {
        chefEquipe: true,
        equipeId: newTeam.id,
      },
    });

    res.status(201).json({
      success: true,
      message: "Team created successfully with you as team leader",
      team: newTeam,
    });
  } catch (error) {
    console.error("Error creating team:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
//Update Equipe (status and skills )

exports.updateEquipe = async (req, res) => {
  try {
    const { status, skills } = req.body;
    const { equipeId } = req.params;
    const equipe = await prisma.equipe.findUnique({
      where: { id: parseInt(equipeId) },
    });
    if (!equipeId || !equipe) {
      return res.status(404).json({ error: "Team not found" });
    }

    //update
    await prisma.equipe.update({
      where: { id: equipeId },
      data: { status: status, skills: skills },
    });
    return res.status(200).json({ message: `Modifications done.` });
  } catch (error) {
    console.error("Error updating team status:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
