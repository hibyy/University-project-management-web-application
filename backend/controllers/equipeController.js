// backend/controllers/equipeController.js

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Créer une nouvelle équipe avec le créateur comme chef d'équipe
exports.createEquipe = async (req, res) => {
    try {
        const { nom, projetId } = req.body;
        const userId = req.user.id; // ID de l'étudiant authentifié

        // Vérifier que l'utilisateur est un étudiant
        const etudiant = await prisma.etudiant.findUnique({
            where: { id: userId }
        });

        if (!etudiant) {
            return res.status(403).json({ error: 'Seuls les étudiants peuvent créer des équipes' });
        }

        // Vérifier si l'étudiant n'est pas déjà dans une équipe
        if (etudiant.equipeId !== null) {
            return res.status(400).json({ error: 'Vous êtes déjà membre d\'une équipe' });
        }

        // Créer la nouvelle équipe
        const nouvelleEquipe = await prisma.equipe.create({
            data: {
                nom,
                projetId: projetId ? parseInt(projetId) : null,
                etudiants: {
                    connect: { id: userId }
                }
            }
        });

        // Mettre à jour l'étudiant comme chef d'équipe
        await prisma.etudiant.update({
            where: { id: userId },
            data: {
                chefEquipe: true,
                equipeId: nouvelleEquipe.id
            }
        });

        res.status(201).json({
            success: true,
            message: 'Équipe créée avec succès avec vous comme chef d\'équipe',
            equipe: nouvelleEquipe
        });
    } catch (error) {
        console.error('Erreur lors de la création de l\'équipe:', error);
        res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};