const asyncHandler = require('express-async-handler');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
//linked
// Obtenir les sujets disponibles en filtrant par niveau et éventuellement spécialité
const getSujetsDisponibles = asyncHandler(async (req, res) => {
    try {
        const { niveau } = req.query;
        const etudiant = req.etudiant; // Récupérer les infos de l'étudiant depuis le middleware

        // Construire la clause de filtrage
        const whereClause = {
            status: "accepted",
            niveau: parseInt(niveau) || parseInt(etudiant.niveau),
            ...(etudiant.specialite.toLowerCase() !== "none" && {
              specialite: {
                equals: etudiant.specialite.toLowerCase(),
                mode: "insensitive"  // <-- Prisma case-insensitive match
              }
            })
          };
          

        // Récupérer les sujets avec leurs relations
        const sujets = await prisma.sujet.findMany({
            where: whereClause,
            include: {
                Entreprise: true,
                Enseignant: true,
                equipeEncadrants: {
                    include: {
                        Enseignants: true
                    }
                }
            }
        });

        if (sujets.length === 0) {
            return res.status(200).json({ message: "Aucun sujet ne correspond à vos critères", subjects: [] });
        }

        res.status(200).json(sujets);
    } catch (error) {
        console.error("Erreur lors de la récupération des sujets:", error);
        res.status(500).json({ message: "Erreur serveur lors de la récupération des sujets" });
    }
});

module.exports = {
    getSujetsDisponibles
};