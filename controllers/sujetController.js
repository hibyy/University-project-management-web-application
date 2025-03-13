const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Fonction pour déposer un sujet
exports.deposerSujet = async (req, res) => {
    const { titre, description, niveau, specialite, encadrantsEmails } = req.body; // Remplacer encadrantsIds par encadrantsEmails
    const userId = req.user.userId; // Récupérer l'ID de l'utilisateur connecté
    const role = req.user.role;     // Récupérer le rôle de l'utilisateur

    try {
        let sujet;

        // Créer le sujet en fonction du rôle de l'utilisateur
        if (role === 'enseignant') {
            sujet = await prisma.sujet.create({
                data: {
                    titre,
                    description,
                    niveau,
                    specialite,
                    enseignantId: userId,
                },
            });
        } else if (role === 'entreprise') {
            sujet = await prisma.sujet.create({
                data: {
                    titre,
                    description,
                    niveau,
                    specialite,
                    entrepriseId: userId,
                },
            });
        } else {
            return res.status(400).json({ error: "Seuls les enseignants et les entreprises peuvent déposer un sujet." });
        }

        // Récupérer les IDs des encadrants à partir de leurs emails
        if (encadrantsEmails && encadrantsEmails.length > 0) {
            const encadrants = await prisma.enseignant.findMany({
                where: {
                    email: { in: encadrantsEmails }, // Trouver les enseignants par leurs emails
                },
                select: {
                    id: true, // Sélectionner uniquement les IDs
                },
            });

            // Vérifier que tous les emails correspondent à des enseignants existants
            if (encadrants.length !== encadrantsEmails.length) {
                return res.status(404).json({ error: "Un ou plusieurs emails ne correspondent à aucun enseignant." });
            }

            // Sauvegarder les encadrants dans la table EquipeEncadrants
            await prisma.equipeEncadrants.createMany({
                data: encadrants.map(encadrant => ({
                    sujetId: sujet.id,
                    encadrantId: encadrant.id,
                })),
            });
        }

        res.status(201).json({
            message: "Sujet déposé avec succès",
            sujet,
            encadrantsEmails, // Optionnel : retourner les emails des encadrants
        });
    } catch (error) {
        console.error("Erreur lors du dépôt du sujet :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

// Fonction pour supprimer un sujet
exports.deleteSujet = async (req, res) => {
    const { id } = req.params;

    try {
        // Supprimer les entrées associées dans la table EquipeEncadrants
        await prisma.equipeEncadrants.deleteMany({
            where: { sujetId: parseInt(id) },
        });

        // Supprimer le sujet
        await prisma.sujet.delete({
            where: { id: parseInt(id) },
        });

        res.status(204).send(); // Réponse sans contenu (succès)
    } catch (error) {
        console.error("Erreur lors de la suppression du sujet :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

// Fonction pour mettre à jour un sujet
exports.updateSujet = async (req, res) => {
    const { id } = req.params;
    const { titre, description, niveau, specialite, encadrantsEmails } = req.body;

    try {
        // Mettre à jour les informations du sujet
        const sujet = await prisma.sujet.update({
            where: { id: parseInt(id) },
            data: { titre, description, niveau, specialite },
        });

        // Mettre à jour les encadrants si des emails sont fournis
        if (encadrantsEmails && encadrantsEmails.length > 0) {
            // Supprimer les anciens encadrants
            await prisma.equipeEncadrants.deleteMany({
                where: { sujetId: parseInt(id) },
            });

            // Récupérer les IDs des nouveaux encadrants à partir de leurs emails
            const encadrants = await prisma.enseignant.findMany({
                where: {
                    email: { in: encadrantsEmails },
                },
                select: {
                    id: true,
                },
            });

            // Vérifier que tous les emails correspondent à des enseignants existants
            if (encadrants.length !== encadrantsEmails.length) {
                return res.status(404).json({ error: "Un ou plusieurs emails ne correspondent à aucun enseignant." });
            }

            // Ajouter les nouveaux encadrants
            await prisma.equipeEncadrants.createMany({
                data: encadrants.map(encadrant => ({
                    sujetId: parseInt(id),
                    encadrantId: encadrant.id,
                })),
            });
        }

        res.status(200).json({
            message: "Sujet mis à jour avec succès",
            sujet,
            encadrantsEmails, // Optionnel : retourner les emails des encadrants
        });
    } catch (error) {
        console.error("Erreur lors de la mise à jour du sujet :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

// Fonction pour récupérer tous les sujets
exports.getSujets = async (req, res) => {
    try {
        const sujets = await prisma.sujet.findMany();
        res.status(200).json(sujets);
    } catch (error) {
        console.error("Erreur lors de la récupération des sujets :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

// Fonction pour récupérer un sujet par son ID
exports.getSujetById = async (req, res) => {
    const { id } = req.params;

    try {
        const sujet = await prisma.sujet.findUnique({
            where: { id: parseInt(id) },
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