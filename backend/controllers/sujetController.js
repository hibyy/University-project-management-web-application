const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const bcrypt = require("bcrypt");

// FUNCTION POUR DEPOSER UN SUJET--ZEDT F SCHEMA A MODEL TA3 USER PSQ 7TAJIT LE ROLE
exports.deposerSujet = async (req, res) => {
  try {
    const { titre, description, niveau, specialite, encadrantsEmails } = req.body;
    const documentPath = req.file ? req.file.path : null;

    // Convert string to array
    const encadrantsArray = JSON.parse(encadrantsEmails);

    console.log("Received Data:", {
      titre,
      description,
      niveau,
      specialite,
      encadrantsArray,
      documentPath
    });

    // Verification du rôle
    const userId = req.user.userId;
    const role = req.user.role;

    if (role !== "enseignant") {
      return res.status(403).json({ error: "Unauthorized: Only students can submit projects." });
    }

    // Enregistrer dans la base de données (à compléter selon ton modèle)
    const newSujet = await Sujet.create({
      titre,
      description,
      niveau,
      specialite,
      document: documentPath,
      encadrants: encadrantsArray, 
      createdBy: userId
    });

    res.status(201).json({ message: "Sujet déposé avec succès", sujet: newSujet });
  } catch (error) {
    console.error("Erreur lors du dépôt du sujet:", error);
    res.status(500).json({ error: "Erreur interne du serveur" });
  }
};

// FUNTION T3 SUPPRESSION
exports.deleteSujet = async (req, res) => {
  const { id } = req.params;

  try {
    // CHERCHER 3LA SUJET LI BAGHY Y SUPPRIMIH
    const sujet = await prisma.sujet.findUnique({
      where: { id: parseInt(id) },
      include: { equipeEncadrants: true, Projet: true }, // HADO LES RELATION LIEE M3A MODEL T3 SUJET CHOFO SCHEMA TFHMO
    });

    if (!sujet) {
      return res.status(404).json({ error: "Sujet non trouvé" });
    }

    // Supprimer les entrées associées dans la table EquipeEncadrants
    if (sujet.equipeEncadrants) {
      // D'abord, dissocier les enseignants de l'équipe d'encadrants YA3NI NGL3O AYY HAJA KANAT CONNECTER M3A SUJET TANI CHOFO SCHEMA TAFHMO
      await prisma.equipeEncadrants.update({
        where: { id: sujet.equipeEncadrants.id },
        data: {
          Enseignants: {
            set: [], // Dissocier tous les enseignants
          },
        },
      });

      // Ensuite, dissocier l'équipe d'encadrants du sujet
      await prisma.sujet.update({
        where: { id: parseInt(id) },
        data: {
          encadrants: null, // Dissocier l'équipe d'encadrants du sujet
        },
      });

      // Enfin, supprimer l'équipe d'encadrants
      await prisma.equipeEncadrants.delete({
        where: { id: sujet.equipeEncadrants.id },
      });
    }

    // Supprimer les Projets associés au sujet
    if (sujet.Projet && sujet.Projet.length > 0) {
      await prisma.projet.deleteMany({
        where: { sujetId: parseInt(id) },
      });
    }

    // Supprimer le sujet
    await prisma.sujet.delete({
      where: { id: parseInt(id) },
    });

    // Supprimer le fichier associé s'il existe
    if (sujet.document) {
      const fs = require("fs");
      fs.unlink(sujet.document, (err) => {
        if (err)
          console.error("Erreur lors de la suppression du fichier :", err);
      });
    }

    res.status(200).json({ message: "Good job Sara 😍" });
  } catch (error) {
    console.error("Erreur lors de la suppression du sujet :", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};
// Récupérer tous les sujets (BAYNAA)
exports.getSujets = async (req, res) => {
  try {
    const sujets = await prisma.sujet.findMany({
      include: {
        equipeEncadrants: {
          include: {
            Enseignants: true,
          },
        },
        Enseignant: true,
        Entreprise: true,
      },
    });
    res.status(200).json(sujets);
  } catch (error) {
    console.error("Erreur lors de la récupération des sujets :", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// Récupérer un sujet par son ID(BAYNA*2)
exports.getSujetById = async (req, res) => {
  const { id } = req.params;

  try {
    const sujet = await prisma.sujet.findUnique({
      where: { id: parseInt(id) },
      include: {
        equipeEncadrants: {
          include: {
            Enseignants: true,
          },
        },
        Enseignant: true,
        Entreprise: true,
      },
    });

    if (!sujet) {
      return res.status(404).json({ message: "Sujet non trouvé" });
    }

    res.status(200).json(sujet);
  } catch (error) {
    console.error("Erreur lors de la récupération du sujet :", error);
    res.status(500).json({ message: error.message });
  }
};
// MISE A JOUR
exports.updateSujet = async (req, res) => {
  const { id } = req.params;
  const { titre, description, niveau, specialite, encadrantsEmails } = req.body;
  const documentPath = req.file ? req.file.path : null;

  try {
    // Convertir encadrantsEmails en tableau si nécessaire
    let emails = [];
    if (encadrantsEmails) {
      try {
        emails = typeof encadrantsEmails === 'string' 
          ? JSON.parse(encadrantsEmails) 
          : encadrantsEmails;
      } catch (error) {
        return res.status(400).json({
          error: "Le champ 'encadrantsEmails' doit être un tableau JSON valide.",
        });
      }
    }

    // Convertir le niveau en nombre
    const niveauNumber = parseInt(niveau);
    if (isNaN(niveauNumber)) {
      return res.status(400).json({ 
        error: "Le champ 'niveau' doit être un nombre valide." 
      });
    }

    // Mettre à jour les informations du sujet
    const sujet = await prisma.sujet.update({
      where: { id: parseInt(id) },
      data: {
        titre,
        description,
        niveau: niveauNumber, // Utiliser le nombre converti
        specialite,
        document: documentPath,
      },
      include: {
        equipeEncadrants: true,
      },
    });

    // Mettre à jour les encadrants si des emails sont fournis
    if (emails && emails.length > 0) {
      // Récupérer les IDs des encadrants
      const encadrants = await prisma.enseignant.findMany({
        where: { email: { in: emails } },
        select: { id: true },
      });

      // Vérifier la correspondance des emails
      if (encadrants.length !== emails.length) {
        return res.status(404).json({
          error: "Un ou plusieurs emails ne correspondent à aucun enseignant.",
        });
      }

      // Mettre à jour l'équipe d'encadrants
      await prisma.equipeEncadrants.update({
        where: { id: sujet.equipeEncadrants?.id },
        data: {
          Enseignants: {
            set: encadrants.map((encadrant) => ({ id: encadrant.id })),
          },
        },
      });
    }

    res.status(200).json({
      message: "Sujet mis à jour avec succès",
      sujet,
    });
  } catch (error) {
    console.error("Erreur lors de la mise à jour du sujet :", error);
    res.status(500).json({ 
      error: error.message || "Erreur serveur" 
    });
  }
};
