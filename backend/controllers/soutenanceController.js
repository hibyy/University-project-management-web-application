const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.createSoutenance = async (req, res) => {
  try {
    const { equipeId, date, heure, salle, presidentId, membreJuryIds } =
      req.body;
    //membreJuryIds ykoun un tableau

    if (
      !equipeId ||
      !date ||
      !heure ||
      !salle ||
      !presidentId ||
      !membreJuryIds
    ) {
      return res.status(400).json({ error: "All fields are required" });
    }

    if (membreJuryIds.includes(presidentId)) {
      return res
        .status(400)
        .json({ error: "president should not be in members list " });
    }

    const newSoutenance = await prisma.$transaction(async (prisma) => {
      const soutenance = await prisma.soutenance.create({
        data: {
          equipeId,
          date: new Date(date),
          heure,
          salle,
        },
      });

      // president
      await prisma.membreJury.create({
        data: {
          soutenanceId: soutenance.id,
          enseignantId: presidentId,
          estPresident: true,
        },
      });

      //autres membres du jury
      const membreJuryPromises = membreJuryIds.map((enseignantId) => {
        return prisma.membreJury.create({
          data: {
            soutenanceId: soutenance.id,
            enseignantId,
            estPresident: false,
          },
        });
      });

      await Promise.all(membreJuryPromises);

      // affichage
      return prisma.soutenance.findUnique({
        where: { id: soutenance.id },
        include: {
          membresJury: {
            include: {
              enseignant: true,
            },
          },
          equipe: true,
        },
      });
    });

    res.status(201).json(newSoutenance);
  } catch (error) {
    console.error("Detailed error:", error);
    res.status(500).json({ message: error.message });
  }
};

//get soutenances ta3 chaque enseignant
exports.mesSoutenances = async (req, res) => {
  try {
    const enseignantId = req.user.userId;

    const soutenances = await prisma.soutenance.findMany({
      where: {
        membresJury: {
          some: {
            enseignantId,
          },
        },
      },
      include: {
        equipe: {
          include: {
            projet: {
              select: {
                Sujet: {
                  select: {
                    titre: true,
                  },
                },
              },
            },
          },
        },
        membresJury: {
          where: {
            enseignantId,
          },
          select: {
            estPresident: true,
          },
        },
      },
    });

    const formattedSoutenances = soutenances.map((soutenance) => {
      return {
        sujet: soutenance.equipe.projet?.Sujet?.titre,
        date: soutenance.date,
        heure: soutenance.heure,
        salle: soutenance.salle,
        role: soutenance.membresJury[0]?.estPresident ? "President" : "Member",
      };
    });

    res.status(200).json(formattedSoutenances);
  } catch (error) {
    console.error("Detailed error:", error);
    res.status(500).json({ message: error.message });
  }
};

exports.getSoutenanceEquipe = async (req, res) => {
  try {
    const etudiantId = req.user.userId;

    const etudiant = await prisma.etudiant.findUnique({
      where: { id: etudiantId },
      select: { equipeId: true },
    });

    if (!etudiant || !etudiant.equipeId) {
      return res.status(404).json({ message: "No team found" });
    }

    const soutenance = await prisma.soutenance.findUnique({
      where: { equipeId: etudiant.equipeId },
      include: {
        membresJury: {
          include: {
            enseignant: {
              select: {
                nom: true,
                prenom: true,
              },
            },
          },
        },
      },
    });

    if (!soutenance) {
      return res
        .status(404)
        .json({ message: " Defense date not yet scheduled " });
    }

    const formattedSoutenance = {
      date: soutenance.date,
      heure: soutenance.heure,
      salle: soutenance.salle,
      jury: soutenance.membresJury.map((membre) => ({
        nom: `${membre.enseignant.prenom} ${membre.enseignant.nom}`,
        role: membre.estPresident ? "President" : "Member",
      })),
    };

    res.status(200).json(formattedSoutenance);
  } catch (error) {
    console.error("Detailed error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Afficher les livrables d'une équipe pour les enseignants du jury
exports.getLivrablesEquipe = async (req, res) => {
  try {
    const enseignantId = req.user.userId;
    const { equipeId } = req.params;

    // Vérifier si l'enseignant fait partie du jury de la soutenance de cette équipe
    const membreJury = await prisma.membreJury.findFirst({
      where: {
        enseignantId,
        soutenance: {
          equipeId: parseInt(equipeId),
        },
      },
      include: {
        soutenance: true
      }
    });
    
    // Vérifier si le membre du jury existe
    if (!membreJury) {
      return res.status(403).json({ 
        message: "Vous n'êtes pas autorisé à accéder aux livrables de cette équipe" 
      });
    }

    // Récupérer le projet de l'équipe
    const projet = await prisma.projet.findUnique({
      where: { equipeId: parseInt(equipeId) },
      select: { id: true },
    });

    if (!projet) {
      return res.status(404).json({ message: "Projet non trouvé pour cette équipe" });
    }

    // Récupérer les livrables du projet
    const livrables = await prisma.livrable.findMany({
      where: { projetId: projet.id },
      orderBy: { dateDepot: 'desc' },
    });

    res.status(200).json({
      status: "success",
      data: livrables,
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des livrables:", error);
    res.status(500).json({ message: error.message });
  }
};

const PDFDocument = require('pdfkit');
const fs = require('fs-extra');
const path = require('path');

// Générer un PV de délibération
exports.genererPvDeliberation = async (req, res) => {
  try {
    const { soutenanceId } = req.params;
    const { notes, commentaires, decision } = req.body;
    const enseignantId = req.user.userId;

    // Vérifier si l'enseignant est le président du jury
    const membreJury = await prisma.membreJury.findFirst({
      where: {
        soutenanceId: parseInt(soutenanceId),
        enseignantId,
        estPresident: true,
      },
      include: {
        soutenance: {
          include: {
            equipe: {
              include: {
                etudiants: true,
                projet: {
                  include: {
                    Sujet: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!membreJury) {
      return res.status(403).json({ 
        message: "Seul le président du jury peut générer le PV de délibération" 
      });
    }

    // Créer le PV de délibération
    const pv = await prisma.pvDeliberation.create({
      data: {
        soutenanceId: parseInt(soutenanceId),
        notes: notes,
        commentaires: commentaires,
        decision: decision,
        dateGeneration: new Date(),
      },
    });

    // Formater les données pour l'affichage
    const soutenance = membreJury.soutenance;
    const equipe = soutenance.equipe;
    const projet = equipe.projet;
    const sujet = projet.Sujet;

    const pvFormatted = {
      id: pv.id,
      soutenance: {
        date: soutenance.date,
        heure: soutenance.heure,
        salle: soutenance.salle,
      },
      equipe: {
        id: equipe.id,
        etudiants: equipe.etudiants.map(etudiant => ({
          nom: etudiant.nom,
          prenom: etudiant.prenom,
          estChef: etudiant.chefEquipe,
        })),
      },
      projet: {
        sujet: sujet.titre,
      },
      notes: pv.notes,
      commentaires: pv.commentaires,
      decision: pv.decision,
      dateGeneration: pv.dateGeneration,
    };

    // Générer le PDF
    const pdfDir = path.join(__dirname, '../uploads-pv');
    await fs.ensureDir(pdfDir); // Crée le dossier s'il n'existe pas
    
    const pdfFileName = `PV_${soutenanceId}_${Date.now()}.pdf`;
    const pdfPath = path.join(pdfDir, pdfFileName);
    
    // Créer le document PDF
    const doc = new PDFDocument({ margin: 50 });
    const stream = fs.createWriteStream(pdfPath);
    
    doc.pipe(stream);
    
    // En-tête du document
    doc.fontSize(20).text('PROCÈS-VERBAL DE DÉLIBÉRATION', { align: 'center' });
    doc.moveDown();
    doc.fontSize(14).text('Soutenance de Projet', { align: 'center' });
    doc.moveDown(2);
    
    // Informations sur la soutenance
    doc.fontSize(12).text(`Date: ${new Date(soutenance.date).toLocaleDateString()}`);
    doc.text(`Heure: ${soutenance.heure}`);
    doc.text(`Salle: ${soutenance.salle}`);
    doc.moveDown();
    
    // Informations sur le projet
    doc.fontSize(14).text('Projet', { underline: true });
    doc.fontSize(12).text(`Titre: ${sujet.titre}`);
    doc.moveDown();
    
    // Informations sur l'équipe
    doc.fontSize(14).text('Équipe', { underline: true });
    equipe.etudiants.forEach(etudiant => {
      doc.fontSize(12).text(`${etudiant.prenom} ${etudiant.nom}${etudiant.chefEquipe ? ' (Chef d\'équipe)' : ''}`);
    });
    doc.moveDown();
    
    // Notes et évaluation
    doc.fontSize(14).text('Évaluation', { underline: true });
    doc.fontSize(12).text(`Notes: ${notes}`);
    doc.moveDown();
    
    // Commentaires
    doc.fontSize(14).text('Commentaires', { underline: true });
    doc.fontSize(12).text(commentaires);
    doc.moveDown();
    
    // Décision
    doc.fontSize(14).text('Décision', { underline: true });
    doc.fontSize(12).text(decision);
    doc.moveDown(2);
    
    // Signatures
    doc.fontSize(14).text('Signatures', { underline: true });
    doc.fontSize(12).text('Président du jury:');
    doc.moveDown(2);
    doc.text('_______________________');
    doc.moveDown();
    doc.text('Membres du jury:');
    doc.moveDown(2);
    doc.text('_______________________');
    doc.moveDown();
    doc.text('_______________________');
    
    // Finaliser le document
    doc.end();
    
    // Attendre que le fichier soit écrit
    await new Promise((resolve) => {
      stream.on('finish', resolve);
    });
    
    // Ajouter le chemin du PDF à la réponse
    pvFormatted.pdfPath = `/uploads-pv/${pdfFileName}`;

    res.status(201).json({
      status: "success",
      data: pvFormatted,
      pdfUrl: `/uploads-pv/${pdfFileName}` // URL pour télécharger le PDF
    });
  } catch (error) {
    console.error("Erreur lors de la génération du PV:", error);
    res.status(500).json({ message: error.message });
  }
};

// Route pour télécharger le PV en PDF
exports.telechargerPvPdf = async (req, res) => {
  try {
    const { fileName } = req.params;
    const filePath = path.join(__dirname, '../uploads-pv', fileName);
    
    // Vérifier si le fichier existe
    if (!await fs.pathExists(filePath)) {
      return res.status(404).json({ message: "Le fichier PDF n'a pas été trouvé" });
    }
    
    // Envoyer le fichier
    res.download(filePath);
  } catch (error) {
    console.error("Erreur lors du téléchargement du PV:", error);
    res.status(500).json({ message: error.message });
  }
};
