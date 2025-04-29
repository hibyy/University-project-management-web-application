const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const asyncHandler = require("express-async-handler");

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
    const { title, date, heure, salle, duration, type } = req.body;
    const projetId = req.params.projectId;

    if (!date || !heure || !salle || !duration || !type || !title) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const rdv = await prisma.rendezVous.create({
      data: {
        date: date,
        title: title,
        heure: heure,
        salle: salle,
        duration: duration,
        type: type,
        projetId: projetId,
      },
    });
  } catch (error) {
    console.error("Error creating appointment:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//update status ta3 appointment (encadrant)
exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const appointment = await prisma.rendezVous.update({
      where: { id: parseInt(appointmentId) },
      data: { status: status },
    });

    return res.status(200).json({
      status: "success",
      data: appointment,
    });
  } catch (error) {
    console.error("Error updating appointment status:", error);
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

//deposer un livrable (chef dequipe)
exports.deposerLivrable = async (req, res) => {
  try {
    const projetId = parseInt(req.params.projectId);
    const { nom } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Please provide a file",
      });
    }

    // Create
    const livrable = await prisma.livrable.create({
      data: {
        nom: nom || req.file.originalname,
        fichier: req.file.path,
        projetId: projetId,
        status: "PENDING",
      },
    });

    return res.status(201).json({
      status: "success",
      message: "Deliverable submitted successfully",
      data: livrable,
    });
  } catch (error) {
    console.error("Error submitting deliverable:", error);
    return res.status(500).json({
      message: "Error while submitting deliverable",
    });
  }
};


//afficher les livrables
exports.getLivrables = asyncHandler(async (req, res) => {
  const { projectId } = req.params;

  try {
    const livrables = await prisma.livrable.findMany({
      where: {
        projetId: parseInt(projectId),
      },
    });

    res.json(livrables);
  } catch (error) {
    console.error("Error while fetching deliverables:", error);
    res.status(500).json({ message: "Error while fetching deliverables" });
  }
});
