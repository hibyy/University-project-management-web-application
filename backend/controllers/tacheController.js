const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const asyncHandler = require("express-async-handler");

exports.createTache = asyncHandler(async (req, res) => {
  const { description, deadline } = req.body;
  const { projectId } = req.params;

  try {
    const task = await prisma.task.create({
      data: {
        description,
        deadline: new Date(deadline),
        projetId: parseInt(projectId, 10),
        status: "TODO",
      },
    });

    res.status(201).json(task);
  } catch (error) {
    console.error("Erreur lors de la création de la tâche:", error);
    res.status(500).json({ message: "Erreur lors de la création de la tâche" });
  }
});

exports.getTaches = asyncHandler(async (req, res) => {
  const { projectId } = req.params;

  try {
    const tasks = await prisma.task.findMany({
      where: {
        projetId: projectId,
      },
      include: {
        projet: {
          include: {
            equipe: true,
          },
        },
      },
    });

    res.json(tasks);
  } catch (error) {
    console.error("Error while fetching tasks:", error);
    res.status(500).json({ message: "Error while fetching tasks" });
  }
});

// Supprimer une tâche
exports.deleteTache = asyncHandler(async (req, res) => {
  const { taskId } = req.params;

  try {
    await prisma.task.delete({
      where: {
        id: parseInt(taskId),
      },
    });

    res.json({ message: "Task deleted succesfully" });
  } catch (error) {
    console.error("Error while deleting the task:", error);
    res.status(500).json({ message: "Error while deleting the task" });
  }
});
