const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
exports.createEquipe = async (req, res) => {
  try {
    const userId = req.user?.id;
    
    if (!userId) {
      return res.status(400).json({ error: "Utilisateur non authentifié" });
    }
    
    const { skillsRequired } = req.body;
    const student = await prisma.etudiant.findUnique({
      where: { id: userId },
      select: {
        id: true,
        equipeId: true,
        niveau: true,
        specialite: true,
      },
    });

    if (student.equipeId !== null) {
      return res.status(400).json({ error: "You are already a member of a team" });
    }

    const validatedSkills = Array.isArray(skillsRequired) 
      ? skillsRequired.filter(skill => typeof skill === 'string')
      : [];

    // Créer l'équipe et mettre à jour l'étudiant en une opération
    const newTeam = await prisma.equipe.create({
      data: {
        niveau: student.niveau,
        specialite: student.specialite,
        skillsRequired: validatedSkills,
        etudiants: {
          connect: {
            id: userId,
          },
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

    // Mettre à jour l'étudiant comme chef d'équipe
    await prisma.etudiant.update({
      where: { id: userId },
      data: {
        chefEquipe: true,
        equipeId: newTeam.id,
      },
    });

    // Recharger les données de l'équipe pour avoir les dernières infos
    const updatedTeam = await prisma.equipe.findUnique({
      where: { id: newTeam.id },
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

    res.status(201).json({
      success: true,
      message: "Team created successfully with you as team leader",
      team: updatedTeam,
    });
  } catch (error) {
    console.error("Error creating team:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};