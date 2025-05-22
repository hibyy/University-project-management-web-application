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
