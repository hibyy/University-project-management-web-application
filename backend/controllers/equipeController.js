const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
exports.createEquipe = async (req, res) => {
  try {
    const userId = req.user.userId;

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
      return res
        .status(400)
        .json({ error: "You are already a member of a team" });
    }

    const validatedSkills = Array.isArray(skillsRequired)
      ? skillsRequired.filter((skill) => typeof skill === "string")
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
//Update Equipe (status and skills )

exports.updateEquipe = async (req, res) => {
  try {
    const { status, skillsRequired } = req.body;
    const { equipeId } = req.params;

    // Find team and count members
    const equipe = await prisma.equipe.findUnique({
      where: { id: parseInt(equipeId) },
      include: {
        _count: {
          select: { etudiants: true },
        },
        etudiants: true,
      },
    });

    if (!equipe) {
      return res.status(404).json({ error: "Team not found" });
    }

    const validatedSkills = Array.isArray(skillsRequired)
      ? skillsRequired.filter((skill) => typeof skill === "string")
      : equipe.skillsRequired;

    // Determiner status based on team size
    let finalStatus = status;
    const memberCount = equipe._count.etudiants;
    let msg = null;

    if (memberCount < equipe.minMembers) {
      finalStatus = "INCOMPLET";
      if (status == "COMPLET") {
        msg = "Cannot set status to COMPLET: Insufficient team members";
      }
    } else if (memberCount >= equipe.maxMembers) {
      finalStatus = "COMPLET";
      if (status == "INCOMPLET") {
        msg =
          "Cannot set status to INCOMPLET: Number of team members has attempted to exceed the maximum limit";
      }
    }

    // Update
    const updatedTeam = await prisma.equipe.update({
      where: { id: parseInt(equipeId) },
      data: {
        status: finalStatus,
        skillsRequired: validatedSkills,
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

    const response = {
      message: "Team updated successfully",
      team: updatedTeam,
      status: finalStatus,
      memberCount: memberCount,
    };

    if (msg) {
      response.warning = msg;
    }

    return res.status(200).json(response);
  } catch (error) {
    console.error("Error updating team:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


exports.leaveTeam = async (req, res) => {
  const { etudiantId, newChefId } = req.body;

  try {
    const student = await prisma.etudiant.findUnique({
      where: { id: etudiantId },
      include: { equipe: { include: { etudiants: true } } } // <-- هنا التعديل
    });

    if (!student?.equipeId) {
      return res.status(400).json({ message: "Student does not belong to any team." });
    }

    const team = student.equipe;

    if (student.chefEquipe) {
      if (team.etudiants.length > 1) {
        if (!newChefId) {
          return res.status(400).json({ message: "You must assign a new leader before leaving the team." });
        }

        const newLeader = team.etudiants.find(e => e.id === newChefId);
        if (!newLeader) {
          return res.status(404).json({ message: "The new leader must be a member of the same team." });
        }

        await prisma.etudiant.update({
          where: { id: newChefId },
          data: { chefEquipe: true }
        });
      }
    }

    await prisma.etudiant.update({
      where: { id: etudiantId },
      data: {
        equipeId: null,
        chefEquipe: false
      }
    });

    const updatedTeam = await prisma.equipe.findUnique({
      where: { id: team.id },
      include: { etudiants: true }
    });

    if (updatedTeam.etudiants.length === 0) {
      await prisma.equipe.delete({ where: { id: team.id } });
    }

    res.status(200).json({ message: "Student successfully left the team." });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
};
