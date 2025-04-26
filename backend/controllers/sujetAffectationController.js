const asyncHandler = require('express-async-handler');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Obtenir les sujets disponibles avec filtrage par niveau et recherche par mots-clés
const getSujetsDisponibles = asyncHandler(async (req, res) => {
    try {
        const { keywords, niveau } = req.query;
        const etudiantId = req.user.userId;

        // Vérifier si l'étudiant existe et obtenir son niveau et sa spécialité
        const etudiant = await prisma.etudiant.findUnique({
            where: { id: etudiantId },
            select: {
                niveau: true,
                specialite: true
            }
        });

        if (!etudiant) {
            return res.status(404).json({ message: "Étudiant non trouvé" });
        }

        // Construire la requête de base
        const whereClause = {
            status: "accepted",
            niveau: parseInt(niveau) || parseInt(etudiant.niveau),
            specialite: etudiant.specialite !== "none" ? etudiant.specialite : undefined
        };

        // Supprimer la spécialité de la clause where si elle est undefined
        if (whereClause.specialite === undefined) {
            delete whereClause.specialite;
        }

        console.log('WhereClause:', whereClause);

        // Ajouter la recherche par mots-clés si spécifié
        if (keywords) {
            const searchTerms = keywords.split(' ');
            whereClause.OR = [
                ...searchTerms.map(term => ({
                    titre: { contains: term, mode: 'insensitive' }
                })),
                ...searchTerms.map(term => ({
                    description: { contains: term, mode: 'insensitive' }
                }))
            ];
        }

        // Récupérer les sujets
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
            return res.status(200).json({ message: "No subjects found matching your criteria", subjects: [] });
        }

        res.status(200).json(sujets);
    } catch (error) {
        console.error("Erreur lors de la récupération des sujets:", error);
        res.status(500).json({ message: "Erreur lors de la récupération des sujets" });
    }
});

module.exports = {
    getSujetsDisponibles
};