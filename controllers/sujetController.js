const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const bcrypt = require('bcrypt');

// GHUR ZADTHA BACH NDUR HASH LI DKHLTHOM ANA
exports.hashExistingPasswords = async (req, res) => {
  try {
    const enseignants = await prisma.enseignant.findMany();

    for (const enseignant of enseignants) {
      const hashedPassword = await bcrypt.hash(enseignant.password, 10);
      await prisma.enseignant.update({
        where: { id: enseignant.id },
        data: { password: hashedPassword },
      });
    }

    res.status(200).json({ message: "Mots de passe hachés avec succès" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// FUNCTION POUR DEPOSER UN SUJET--ZEDT F SCHEMA A MODEL TA3 USER PSQ 7TAJIT LE ROLE
exports.deposerSujet = async (req, res) => {
    const { titre, description, niveau, specialite, encadrantsEmails } = req.body;
    const documentPath = req.file ? req.file.path : null; // Chemin du fichier uploadé
    
    const userId = req.user.userId; // ID de USER CONNECTER
    console.log("Rôle de l'utilisateur:", req.user.role);
    const role = req.user.role; // ROLE 

    try {
        // VERIFICATION T3 ROLE
        if (role !== 'enseignant' && role !== 'entreprise') {
            return res.status(403).json({ error: "Seuls les enseignants et les entreprises peuvent déposer un sujet." });
        }

        // HADI DRTHA PSQ POSTMAN F "FROM-DATA" MAFIHCH INT SOO SINON N9DRO NGL3OHA MMB3D
        const niveauNumber = parseInt(niveau);
        if (isNaN(niveauNumber)) {
            return res.status(400).json({ error: "Le champ 'niveau' doit être un nombre valide." });
        }

        // Convertir encadrantsEmails en tableau si nécessaire
        let emails = encadrantsEmails;
        if (typeof encadrantsEmails === 'string') {
            try {
                emails = JSON.parse(encadrantsEmails);
            } catch (error) {
                return res.status(400).json({ error: "Le champ 'encadrantsEmails' doit être un tableau JSON valide." });
            }
        }

        // Récupérer les IDs des encadrants à partir de leurs emails
        const encadrants = await prisma.enseignant.findMany({
            where: { email: { in: emails } },
            select: { id: true },
        });

        // VERIFICATION T3 WASH LES EMAIL T3 DES ENSEIGNAT OR ENTEPRISE DEJA EXISTEE
        if (encadrants.length !== emails.length) {
            return res.status(404).json({ error: "Un ou plusieurs emails ne correspondent à aucun enseignant." });
        }

        // CEATION DE SUJET FINALLYYYY
        const sujet = await prisma.sujet.create({
            data: {
                titre,
                description,
                niveau: niveauNumber, // Utiliser le niveau converti
                specialite,
                document: documentPath,
                ...(role === 'enseignant' && { Enseignant: { connect: { id: userId } }}),
                ...(role === 'entreprise' && { Entreprise: { connect: { id: userId }} }),
                // DRT EQUIPE ENCADRANT INCLUS F FUNCTION T3 DEPOT Y3NI KI Y CLIQUIER SUR BOTTON ZWJA 3AD BACH TAPPLIQUA
                equipeEncadrants: {
                    create: {
                        Enseignants: {
                            connect: encadrants.map(encadrant => ({ id: encadrant.id })),
                        },
                    },
                },
            },
            include: {
                equipeEncadrants: {
                    include: {
                        Enseignants: true,
                    },
                },
            },
        });

        res.status(201).json({
            message: "Sujet déposé avec succès",
            sujet,
            encadrantsEmails: emails,
        });
    } catch (error) {
        console.error("Erreur lors du dépôt du sujet :", error);
        res.status(500).json({ error: "Erreur serveur" });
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
        const fs = require('fs');
        fs.unlink(sujet.document, (err) => {
          if (err) console.error("Erreur lors de la suppression du fichier :", err);
        });
      }
  
      res.status(200).json({ message:"Good job Sara 😍"  });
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
            return res.status(404).json({ error: "Sujet non trouvé" });
        }

        res.status(200).json(sujet);
    } catch (error) {
        console.error("Erreur lors de la récupération du sujet :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};
// MISE A JOUR 
exports.updateSujet = async (req, res) => {
    const { id } = req.params;
    const { titre, description, niveau, specialite, encadrantsEmails } = req.body;
    const documentPath = req.file ? req.file.path : null; // Récupérer le chemin du fichier uploadé

    try {
        // Mettre à jour les informations du sujet
        const sujet = await prisma.sujet.update({
            where: { id: parseInt(id) },
            data: {
                titre,
                description,
                niveau,
                specialite,
                document: documentPath, // Mettre à jour le chemin du document
            },
            include: {
                equipeEncadrants: true, // Inclure l'équipe d'encadrants dans la réponse
            },
        });

        // Mettre à jour les encadrants si des emails sont fournis
        if (encadrantsEmails && encadrantsEmails.length > 0) {
            // Récupérer les IDs des encadrants à partir de leurs emails
            const encadrants = await prisma.enseignant.findMany({
                where: { email: { in: encadrantsEmails } },
                select: { id: true },
            });

            // Vérifier que tous les emails correspondent à des enseignants existants
            if (encadrants.length !== encadrantsEmails.length) {
                return res.status(404).json({ error: "Un ou plusieurs emails ne correspondent à aucun enseignant." });
            }

            // Mettre à jour l'équipe d'encadrants
            await prisma.equipeEncadrants.update({
                where: { id: sujet.equipeEncadrants.id },
                data: {
                    Enseignants: {
                        set: encadrants.map(encadrant => ({ id: encadrant.id })),
                    },
                },
            });
        }

        res.status(200).json({
            message: "Sujet mis à jour avec succès",
            sujet,
            encadrantsEmails,
        });
    } catch (error) {
        console.error("Erreur lors de la mise à jour du sujet :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};