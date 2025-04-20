const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.createEquipe = async (req, res) => {
  try {
    const { userId } = req.user;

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
    //sidSara : ajout verification du nombre d'equipes maximal
    // calcul max teams bach nchoufou si on peut creer
    const studentNiveau = String(student.niveau);
    const currentTeamsCount = await prisma.equipe.count({
      where: { niveau: studentNiveau },
    });

    const equipeConfig = await prisma.equipe.findFirst({
      where: { niveau: student.niveau },
      select: { minMembers: true },
    });

    // seulement si l'equipeConfig existe, on va calculer le max teams prc sinon ca veut dire que c'est la 1ere equipe donc on peut la creer
    if (equipeConfig) {
      const nbrEtudiants = await prisma.etudiant.count({
        where: { niveau: student.niveau },
      });
      const maximumTeams = Math.floor(nbrEtudiants / equipeConfig.minMembers);

      if (currentTeamsCount >= maximumTeams) {
        return res.status(400).json({
          error: "Maximum number of teams reached for this level",
          currentTeams: currentTeamsCount,
          maxTeams: maximumTeams,
        });
      }
    }

    const validatedSkills = Array.isArray(skillsRequired)
      ? skillsRequired.filter((skill) => typeof skill === "string")
      : [];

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
        // Si c'est la première équipe, utiliser les valeurs par défaut
        minMembers: equipeConfig?.minMembers ?? 2,
        maxMembers: equipeConfig?.maxMembers ?? 4,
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

    await prisma.etudiant.update({
      where: { id: userId },
      data: {
        chefEquipe: true,
        equipeId: newTeam.id,
      },
    });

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
  const etudiantId = req.user.userId;
  const { newChefId } = req.body;

  try {
    const student = await prisma.etudiant.findUnique({
      where: { id: etudiantId },
      include: { equipe: { include: { etudiants: true } } }, // <-- هنا التعديل
    });

    if (!student?.equipeId) {
      return res
        .status(400)
        .json({ message: "Student does not belong to any team." });
    }

    const team = student.equipe;

    if (student.chefEquipe) {
      if (team.etudiants.length > 1) {
        if (!newChefId) {
          return res.status(400).json({
            message: "You must assign a new leader before leaving the team.",
          });
        }

        const newLeader = team.etudiants.find((e) => e.id === newChefId);
        if (!newLeader) {
          return res.status(404).json({
            message: "The new leader must be a member of the same team.",
          });
        }

        await prisma.etudiant.update({
          where: { id: newChefId },
          data: { chefEquipe: true },
        });
      }
    }

    await prisma.etudiant.update({
      where: { id: etudiantId },
      data: {
        equipeId: null,
        chefEquipe: false,
      },
    });

    const updatedTeam = await prisma.equipe.findUnique({
      where: { id: team.id },
      include: { etudiants: true },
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

exports.getTeams = async (req, res) => {
  try {
    const { niveau, specialite } = req.query;

    let whereClause = {};
    if (niveau) whereClause.niveau = parseInt(niveau);
    if (specialite) whereClause.specialite = specialite;

    const teams = await prisma.equipe.findMany({
      where: whereClause,
      include: {
        etudiants: {
          select: {
            id: true,
            nom: true,
            prenom: true,
            email: true,
            chefEquipe: true,
            skills: true,
            profileImageUrl: true,
          },
        },
        projet: {
          select: {
            id: true,
            sujetId: true,
            encadrantId: true,
            dateDebut: true,
            dateFin: true,
            Sujet: {
              select: {
                titre: true,
                description: true,
              },
            },
          },
        },
      },
    });

    res.status(200).json({
      success: true,
      teams: teams.map((team) => ({
        id: team.id,
        niveau: team.niveau,
        specialite: team.specialite,
        status: team.status,
        skillsRequired: team.skillsRequired,
        minMembers: team.minMembers,
        maxMembers: team.maxMembers,
        membres: team.etudiants.filter((etudiant) => !etudiant.chefEquipe),
        chefEquipe:
          team.etudiants.find((etudiant) => etudiant.chefEquipe) || null,
        projet: team.projet,
      })),
    });
  } catch (error) {
    console.error("Error fetching teams:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.transferLeadership = async (req, res) => {
  try {
    const { currentLeaderId, newLeaderId } = req.body;

    // Vérifier si l'utilisateur actuel est bien le chef d'équipe
    const currentLeader = await prisma.etudiant.findUnique({
      where: { id: currentLeaderId },
      include: { equipe: true },
    });

    if (!currentLeader || !currentLeader.chefEquipe) {
      return res
        .status(403)
        .json({ message: "Vous n'êtes pas le chef d'équipe." });
    }

    // Vérifier si le nouveau chef est membre de la même équipe
    const newLeader = await prisma.etudiant.findUnique({
      where: { id: newLeaderId },
      include: { equipe: true },
    });

    if (!newLeader || newLeader.equipeId !== currentLeader.equipeId) {
      return res.status(400).json({
        message: "Le nouveau chef doit être membre de la même équipe.",
      });
    }

    // Effectuer le transfert de leadership
    await prisma.$transaction([
      prisma.etudiant.update({
        where: { id: currentLeaderId },
        data: { chefEquipe: false },
      }),
      prisma.etudiant.update({
        where: { id: newLeaderId },
        data: { chefEquipe: true },
      }),
    ]);

    res.status(200).json({
      success: true,
      message: "Le rôle de chef d'équipe a été transféré avec succès.",
    });
  } catch (error) {
    console.error("Erreur lors du transfert du rôle de chef d'équipe:", error);
    res.status(500).json({ error: "Erreur interne du serveur" });
  }
};

exports.getTeamsForAdmin = async (req, res) => {
  try {
    const teams = await prisma.equipe.findMany({
      include: {
        etudiants: {
          select: {
            id: true,
            nom: true,
            prenom: true,
            email: true,
            chefEquipe: true,
            skills: true,
            niveau: true,
            specialite: true,
          },
        },
        projet: {
          select: {
            id: true,
            dateDebut: true,
            dateFin: true,
            Sujet: {
              select: {
                titre: true,
                description: true,
                status: true,
              },
            },
            encadrantId: true,
            sujetId: true,
          },
        },
      },
      orderBy: [{ niveau: "asc" }, { specialite: "asc" }, { status: "asc" }],
    });

    const formattedTeams = teams.map((team) => ({
      id: team.id,
      niveau: team.niveau,
      specialite: team.specialite,
      status: team.status,
      skillsRequired: team.skillsRequired,
      minMembers: team.minMembers,
      maxMembers: team.maxMembers,
      nombreMembres: team.etudiants.length,
      chefEquipe:
        team.etudiants.find((etudiant) => etudiant.chefEquipe) || null,
      membres: team.etudiants.filter((etudiant) => !etudiant.chefEquipe),
      projet: team.projet
        ? {
            ...team.projet,
            statut: team.projet.statut,
            sujet: team.projet.Sujet,
          }
        : null,
    }));

    res.status(200).json({
      success: true,
      totalTeams: teams.length,
      teamsIncomplete: teams.filter((t) => t.status === "INCOMPLET").length,
      teamsComplete: teams.filter((t) => t.status === "COMPLET").length,
      teams: formattedTeams,
    });
  } catch (error) {
    console.error("Error fetching teams for admin:", error);
    res.status(500).json({ error: "Erreur interne du serveur" });
  }
};

//set min max members by admin
exports.minMaxMembers = async (req, res) => {
  try {
    const { minMembers, maxMembers, niveau } = req.body;

    if (!minMembers || !maxMembers || !niveau) {
      return res.status(400).json({
        error: "minMembers, maxMembers and niveau are required",
      });
    }

    if (minMembers >= maxMembers) {
      return res.status(400).json({
        error: "minMembers must be less than maxMembers",
      });
    }

    if (minMembers < 1 || maxMembers < 2) {
      return res.status(400).json({
        error: "Invalid members count",
      });
    }

    await prisma.equipe.updateMany({
      where: { niveau: niveau },
      data: {
        minMembers: minMembers,
        maxMembers: maxMembers,
      },
    });

    return res.status(200).json({
      message: "Min and Max members updated successfully",
      level: niveau,
      minMembers: minMembers,
      maxMembers: maxMembers,
    });
  } catch (error) {
    console.error("Error updating min/max members:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


exports.getEquipeById = async (req, res) => {
  try {
    // Récupération de l'ID de l'équipe à partir des paramètres de la requête
    const { equipeId } = req.params;

    // Validation de l'ID de l'équipe
    if (isNaN(parseInt(equipeId))) {
      return res.status(400).json({ message: "Invalid team ID" });
    }

    // Récupération des données de l'équipe avec Prisma
    const equipe = await prisma.equipe.findUnique({
      where: { id: parseInt(equipeId) },
      include: {
        etudiants: {
          select: {
            id: true,
            nom: true,
            prenom: true,
            email: true,
            chefEquipe: true,
            skills: true,
            profileImageUrl: true,
          },
        },
        projet: {
          select: {
            id: true,
            sujetId: true,
            encadrantId: true,
            dateDebut: true,
            dateFin: true,
            Sujet: {
              select: {
                titre: true,
                description: true,
              },
            },
          },
        },
      },
    });

    // Si l'équipe n'existe pas
    if (!equipe) {
      return res.status(404).json({ message: "Team not found" });
    }

    // Formatage des données de l'équipe pour une réponse claire
    const formattedTeam = {
      id: equipe.id,
      niveau: equipe.niveau,
      specialite: equipe.specialite,
      status: equipe.status,
      skillsRequired: equipe.skillsRequired,
      minMembers: equipe.minMembers,
      maxMembers: equipe.maxMembers,
      membres: equipe.etudiants.map((etudiant) => ({
        ...etudiant,
        role: etudiant.chefEquipe ? 'Chef d\'équipe' : 'Membre', // Ajout du rôle à chaque membre
      })),
      projet: equipe.projet ? {
        id: equipe.projet.id,
        sujetId: equipe.projet.sujetId,
        encadrantId: equipe.projet.encadrantId,
        dateDebut: equipe.projet.dateDebut,
        dateFin: equipe.projet.dateFin,
        sujet: equipe.projet.Sujet ? {
          titre: equipe.projet.Sujet.titre,
          description: equipe.projet.Sujet.description,
        } : null,
      } : null,
    };

    // Envoi de la réponse avec les données formatées
    return res.status(200).json(formattedTeam);
  } catch (error) {
    // Gestion des erreurs
    console.error("Error fetching team:", error);
    return res.status(500).json({
      message: "Error fetching team data",
      error: error.message || "An unexpected error occurred",
    });
  }
};
