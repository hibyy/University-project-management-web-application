const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const asyncHandler = require("express-async-handler");

// Créer une nouvelle tâche
const createTache = asyncHandler(async (req, res) => {
  const { titre, description, deadline, etudiantId } = req.body;
  const encadrantId = req.user.userId;

  try {
    // Vérifier si l'encadrant est bien l'encadrant du projet
    const projet = await prisma.projet.findFirst({
      where: {
        encadrantId: encadrantId
      }
    });

    if (!projet) {
      return res.status(403).json({ message: "Vous n'êtes pas autorisé à créer des tâches pour ce projet" });
    }

    // Vérifier si l'étudiant fait partie de l'équipe du projet
    const etudiant = await prisma.etudiant.findFirst({
      where: {
        id: etudiantId,
        equipe: {
          projet: {
            id: projet.id
          }
        }
      }
    });

    if (!etudiant) {
      return res.status(400).json({ message: "L'étudiant n'appartient pas à l'équipe de ce projet" });
    }

    const tache = await prisma.tache.create({
      data: {
        titre,
        description,
        deadline: new Date(deadline),
        projetId: projet.id,
        etudiantId
      }
    });

    res.status(201).json(tache);
  } catch (error) {
    console.error("Erreur lors de la création de la tâche:", error);
    res.status(500).json({ message: "Erreur lors de la création de la tâche" });
  }
});

// Obtenir toutes les tâches d'un projet
const getTaches = asyncHandler(async (req, res) => {
  const encadrantId = req.user.userId;

  try {
    const taches = await prisma.tache.findMany({
      where: {
        projet: {
          encadrantId: encadrantId
        }
      },
      include: {
        etudiant: {
          select: {
            id: true,
            nom: true,
            prenom: true
          }
        }
      }
    });

    res.json(taches);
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
    const tache = await prisma.tache.findFirst({
      where: {
        id: parseInt(id),
        projet: {
          encadrantId: encadrantId
        }
      }
    });

    if (!tache) {
      return res.status(404).json({ message: "Tâche non trouvée ou accès non autorisé" });
    }

    const updatedTache = await prisma.tache.update({
      where: { id: parseInt(id) },
      data: { status }
    });

    res.json(updatedTache);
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
    const tache = await prisma.tache.findFirst({
      where: {
        id: parseInt(id),
        projet: {
          encadrantId: encadrantId
        }
      }
    });

    if (!tache) {
      return res.status(404).json({ message: "Tâche non trouvée ou accès non autorisé" });
    }

    await prisma.tache.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: "Tâche supprimée avec succès" });
  } catch (error) {
    console.error("Erreur lors de la suppression de la tâche:", error);
    res.status(500).json({ message: "Erreur lors de la suppression de la tâche" });
  }
});

module.exports = {
  createTache,
  getTaches,
  updateTacheStatus,
  deleteTache
};