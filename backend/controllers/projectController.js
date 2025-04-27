const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const asyncHandler = require("express-async-handler");
//projects encadrant
const getMyProjects = async (req, res) => {
  try {
    const { userId } = req.user;
    const projects = await prisma.projet.findMany({
      where: {
        encadrantId: userId,
      },
      include: {
        sujet: {
          select: {
            title: true,
          },
        },
        equipe: {
          select: {
            id: true,
            members: {
              select: {
                nom: true,
                prenom: true,
              },
            },
          },
        },
      },
    });
    if (!projects) {
      return res.status(404).json({ message: "Aucun projet trouvé" });
    }

    return res.status(200).json({
      status: "success",
      data: projects,
    });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//Encadrant : fixer des rdv
const createAppointment = async (req, res) => {
  try {
    const { date, heure, salle } = req.body;
    const projetId = req.projectId;

    if (!date || !heure || !salle) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const rdv = await prisma.RendezVous.create({
      data: {
        date: date,
        heure: heure,
        salle: salle,
        projetId: projetId,
      },
    });
  } catch (error) {
    console.error("Error creating appointment:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//update status ta3 task (chef dequipe)
const updateTaskStatus = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const task = await prisma.tache.update({
      where: { id: parseInt(taskId) },
      data: { status: status },
    });

    return res.status(200).json({
      status: "success",
      data: task,
    });
  } catch (error) {
    console.error("Error updating task status:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//donner une remarque (encadrant)
const addRemark = async (req, res) => {
  try {
    const { remark } = req.body;
    const projetId = req.projectId;

    if (!remark) {
      return res.status(400).json({ message: "Remark is required" });
    }

    const task = await prisma.Remarque.create({
      data: { contenu: remark, projetId: projetId },
    });

    return res.status(200).json({
      status: "success",
      data: task,
    });
  } catch (error) {
    console.error("Error adding remark:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//get all remarks (equipe)
const getAllRemarks = async (req, res) => {
  try {
    const projetId = req.projectId;

    const remarks = await prisma.Remarque.findMany({
      where: { projetId: projetId },
    });

    if (!remarks) {
      return res.status(404).json({ message: "No remarks found" });
    }

    return res.status(200).json({
      status: "success",
      data: remarks,
    });
  } catch (error) {
    console.error("Error fetching remarks:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


// Créer une nouvelle tâche
const createTache = asyncHandler(async (req, res) => {
  const { description, deadline, equipeId } = req.body;
  const encadrantId = req.user.userId;

  try {
    // Vérifier si l'encadrant est bien l'encadrant du projet et si l'équipe existe
    const projet = await prisma.projet.findFirst({
      where: {
        encadrantId: encadrantId,
        equipeId: parseInt(equipeId)
      },
      include: {
        equipe: true
      }
    });

    if (!projet) {
      return res.status(403).json({ message: "Vous n'êtes pas autorisé à créer des tâches pour cette équipe ou l'équipe n'existe pas" });
    }

    const task = await prisma.task.create({
      data: {
        description,
        deadline: new Date(deadline),
        projetId: projet.id,
        status: "TODO"
      }
    });

    res.status(201).json(task);
  } catch (error) {
    console.error("Erreur lors de la création de la tâche:", error);
    res.status(500).json({ message: "Erreur lors de la création de la tâche" });
  }
});

// Obtenir toutes les tâches d'un projet
const getTaches = asyncHandler(async (req, res) => {
  const encadrantId = req.user.userId;
  const { equipeId } = req.query;

  try {
    // Vérifier d'abord si l'encadrant a des projets
    const projets = await prisma.projet.findMany({
      where: {
        encadrantId: encadrantId
      },
      select: {
        id: true,
        equipeId: true
      }
    });

    if (projets.length === 0) {
      return res.status(404).json({ message: "Aucun projet trouvé pour cet encadrant" });
    }

    const whereClause = {
      projet: {
        encadrantId: encadrantId
      }
    };

    if (equipeId) {
      // Vérifier si l'encadrant est responsable de cette équipe
      const projetEquipe = projets.find(p => p.equipeId === parseInt(equipeId));
      if (!projetEquipe) {
        return res.status(403).json({ message: "Vous n'êtes pas autorisé à voir les tâches de cette équipe" });
      }
      whereClause.projet.equipeId = parseInt(equipeId);
    }

    const tasks = await prisma.task.findMany({
      where: whereClause,
      include: {
        projet: {
          include: {
            equipe: true
          }
        }
      }
    });

    res.json(tasks);
  } catch (error) {
    console.error("Erreur lors de la récupération des tâches:", error);
    res.status(500).json({ message: "Erreur lors de la récupération des tâches" });
  }
});

// Mettre à jour le statut d'une tâche
const updateTacheStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const encadrantId = req.user.userId;

  try {
    // Vérifier si la tâche existe et appartient à un projet de l'encadrant
    const task = await prisma.task.findFirst({
      where: {
        id: parseInt(id),
        projet: {
          encadrantId: encadrantId
        }
      }
    });

    if (!task) {
      return res.status(404).json({ message: "Tâche non trouvée ou accès non autorisé" });
    }

    const updatedTask = await prisma.task.update({
      where: { id: parseInt(id) },
      data: { status: status === "DONE" ? "DONE" : "TODO" }
    });

    res.json(updatedTask);
  } catch (error) {
    console.error("Erreur lors de la mise à jour de la tâche:", error);
    res.status(500).json({ message: "Erreur lors de la mise à jour de la tâche" });
  }
});

// Supprimer une tâche
const deleteTache = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const encadrantId = req.user.userId;

  try {
    // Vérifier si la tâche existe et appartient à un projet de l'encadrant
    const task = await prisma.task.findFirst({
      where: {
        id: parseInt(id),
        projet: {
          encadrantId: encadrantId
        }
      }
    });

    if (!task) {
      return res.status(404).json({ message: "Tâche non trouvée ou accès non autorisé" });
    }

    await prisma.task.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: "Tâche supprimée avec succès" });
  } catch (error) {
    console.error("Erreur lors de la suppression de la tâche:", error);
    res.status(500).json({ message: "Erreur lors de la suppression de la tâche" });
  }
});

module.exports = {
  getMyProjects,
  createAppointment,
  updateTaskStatus,
  addRemark,
  getAllRemarks,
  createTache,
  getTaches,
  updateTacheStatus,
  deleteTache
};