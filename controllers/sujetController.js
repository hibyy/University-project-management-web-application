const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
exports.deposerSujet = async (req, res) => {
    const { titre, description, niveau, specialite, encadrantsEmails } = req.body;
    const userId = 3; // Récupérer l'ID de l'utilisateur connecté
    const role = "entreprise"; // Récupérer le rôle de l'utilisateur

    try {
        // Créer le sujet en fonction du rôle de l'utilisateur
        let sujet;

        if (role === 'enseignant') {
            sujet = await prisma.sujet.create({
                data: {
                    titre,
                    description,
                    niveau,
                    specialite,
                    enseignantId: userId, // Associer l'enseignant
                },
            });
        } else if (role === 'entreprise') {
            sujet = await prisma.sujet.create({
                data: {
                    titre,
                    description,
                    niveau,
                    specialite,
                    entrepriseId: userId, // Associer l'entreprise
                },
            });
        } else {
            return res.status(400).json({ error: "Seuls les enseignants et les entreprises peuvent déposer un sujet." });
        }

        // Si des encadrants sont fournis, les associer au sujet
        if (encadrantsEmails && encadrantsEmails.length > 0) {
            // Récupérer les IDs des encadrants à partir de leurs emails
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

            // Créer une équipe d'encadrants et l'associer au sujet
            await prisma.equipeEncadrants.create({
                data: {
                    sujetId: sujet.id, // Associer l'équipe d'encadrants au sujet
                    Enseignants: {
                        connect: encadrants.map(encadrant => ({ id: encadrant.id })),
                    },
                },
            });
        }

        res.status(201).json({
            message: "Sujet déposé avec succès",
            sujet,
            encadrantsEmails,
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

        res.status(204).send();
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

            // Créer une nouvelle équipe d'encadrants pour le sujet
            await prisma.equipeEncadrants.create({
                data: {
                    sujetId: parseInt(id),
                    Enseignants: {
                        connect: encadrants.map(encadrant => ({ id: encadrant.id })),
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

// Fonction pour récupérer tous les sujets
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

// Fonction pour récupérer un sujet par son ID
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