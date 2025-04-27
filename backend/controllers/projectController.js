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
    const projetId = req.params.projectId;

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
    const projetId = req.params.projectId;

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
    const projetId = req.params.projectId;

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




const createTache = asyncHandler(async (req, res) => {
  const { description, deadline, projetId } = req.body;
  const encadrantId = req.user.userId;

  try {
    // Vérifier si le projet existe et si l'encadrant est bien l'encadrant du projet
    const projet = await prisma.projet.findFirst({
      where: {
        id: parseInt(projetId),
        encadrantId: encadrantId
      },
      include: {
        Equipe: true
      }
    });

    if (!projet) {
      return res.status(403).json({ message: "Vous n'êtes pas autorisé à créer des tâches pour ce projet ou le projet n'existe pas" });
    }

    // Vérifier si l'équipe est bien associée au projet
    if (!projet.Equipe) {
      return res.status(400).json({ message: "Aucune équipe n'est associée à ce projet" });
    }

    // Dans ton schéma, le modèle s'appelle "Task" mais Prisma génère généralement des noms en minuscules
    const task = await prisma.Task.create({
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




module.exports = {
  getMyProjects,
  createAppointment,
  updateTaskStatus,
  addRemark,
  getAllRemarks,
  createTache,


};