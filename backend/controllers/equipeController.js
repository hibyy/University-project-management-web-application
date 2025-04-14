const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.createEquipe = async (req, res) => {
  try {
    console.log("req.user:", req.user);
    const userId = req.user?.id; // ou req.user?.userId selon ton middleware
    
    if (!userId) {
      return res.status(400).json({ error: "Utilisateur non authentifié" });
    }
    
    const { skillsRequired } = req.body;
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
    const validatedSkills = Array.isArray(skillsRequired) 
    ? skillsRequired.filter(skill => typeof skill === 'string')
    : [];
    // Create new team using student's niveau and specialite
    const newTeam = await prisma.equipe.create({
      data: {
        niveau: student.niveau,
        specialite: student.specialite,
        skillsRequired: validatedSkills,
        etudiants: {
          connect: { id: userId },
        },
        status: "INCOMPLET",
      },
      include: {
        etudiants: {
          select: {
            id: true,
            nom: true,
            prenom: true,
            email: true,
            chefEquipe: true,
          },
        },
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