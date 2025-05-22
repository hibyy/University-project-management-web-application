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
    res.status(500).json({ message: Error });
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
