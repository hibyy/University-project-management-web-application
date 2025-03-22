const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Supprimer toutes les données existantes dans l'ordre inverse des dépendances
  await prisma.sujet.deleteMany(); // Supprimer les sujets avant equipeEncadrants
  await prisma.equipeEncadrants.deleteMany(); // Supprimer equipeEncadrants
  await prisma.projet.deleteMany();
  await prisma.jury.deleteMany();
  await prisma.etudiant.deleteMany();
  await prisma.equipe.deleteMany();
  await prisma.enseignant.deleteMany();
  await prisma.admin.deleteMany();
  await prisma.entreprise.deleteMany();

  // Seed Etudiant
  const etudiants = await prisma.etudiant.createMany({
    data: [
      { nom: 'Dupont', prenom: 'Jean', email: 'jean.dupont@example.com', password: 'password123', niveau: 1, specialite: 'Informatique' },
      { nom: 'Martin', prenom: 'Alice', email: 'alice.martin@example.com', password: 'password123', niveau: 2, specialite: 'Mathématiques' },
      { nom: 'Bernard', prenom: 'Luc', email: 'luc.bernard@example.com', password: 'password123', niveau: 3, specialite: 'Physique' },
    ],
  });

  // Seed Equipe
  const equipes = await prisma.equipe.createMany({
    data: [
      {},
      {},
      {},
    ],
  });

  // Récupérer les IDs des équipes créées
  const equipesList = await prisma.equipe.findMany();

  // Seed Enseignant
  const enseignants = await prisma.enseignant.createMany({
    data: [
      { nom: 'Leroy', prenom: 'Sophie', email: 'sophie.leroy@example.com', password: 'password123' },
      { nom: 'Moreau', prenom: 'Pierre', email: 'pierre.moreau@example.com', password: 'password123' },
      { nom: 'Petit', prenom: 'Nathalie', email: 'nathalie.petit@example.com', password: 'password123' },
      { nom: 'Sara', prenom: 'Houari', email: 'S.houari@esi-sba.dz', password: 'sara123' },
    ]
  });
  const enseignantsList = await prisma.enseignant.findMany();
  console.log(enseignantsList.map(e => e.id)); // Vérifie les IDs des enseignants
  
  // Seed equipeEncadrants
  const equipeEncadrants = await prisma.equipeEncadrants.createMany({
    data: [
      {},
      {},
      {},
    ],
  });

  // Récupérer les IDs des équipes d'encadrants créées
  const equipeEncadrantsList = await prisma.equipeEncadrants.findMany();

  // Seed Sujet avec des documents
  const sujets = await prisma.sujet.createMany({
    data: [
      { 
        titre: 'Sujet 1', 
        description: 'Description du sujet 1', 
        niveau: 1, 
        specialite: 'Informatique', 
        document: 'https://example.com/documents/sujet1.pdf',
        encadrants: equipeEncadrantsList[0].id,
        status:'validate',
      },
      { 
        titre: 'Sujet 2', 
        description: 'Description du sujet 2', 
        niveau: 2, 
        specialite: 'Mathématiques', 
        document: 'https://example.com/documents/sujet2.pdf',
        encadrants: equipeEncadrantsList[1].id,
        status:'validate',
      },
      { 
        titre: 'Sujet 3', 
        description: 'Description du sujet 3', 
        niveau: 3, 
        specialite: 'Physique', 
        document: 'https://example.com/documents/sujet3.pdf',
        encadrants: equipeEncadrantsList[2].id,
        status:'validate',
      },
    ],
  });

  // Récupérer les IDs des sujets créés
  const sujetsList = await prisma.sujet.findMany();

  const projets = await prisma.projet.createMany({
    data: [
      { 
        equipeId: equipesList[0]?.id, 
        sujetId: sujetsList[0]?.id, 
        encadrantId: enseignantsList[0]?.id, // Assurer que l'ID existe
        dateDebut: new Date(), 
        dateFin: new Date() 
      },
      { 
        equipeId: equipesList[1]?.id, 
        sujetId: sujetsList[1]?.id, 
        encadrantId: enseignantsList[1]?.id, 
        dateDebut: new Date(), 
        dateFin: new Date() 
      },
      { 
        equipeId: equipesList[2]?.id, 
        sujetId: sujetsList[2]?.id, 
        encadrantId: enseignantsList[2]?.id, 
        dateDebut: new Date(), 
        dateFin: new Date() 
      },
    ],
  });
  

  // Seed Jury
  const jurys = await prisma.jury.createMany({
    data: [
      {},
      {},
      {},
    ],
  });

  // Seed Admin
  const admins = await prisma.admin.createMany({
    data: [
      { email: 'admin1@example.com', password: 'admin123' },
      { email: 'admin2@example.com', password: 'admin123' },
      { email: 'admin3@example.com', password: 'admin123' },
    ],
  });

  // Seed Entreprise
  const entreprises = await prisma.entreprise.createMany({
    data: [
      { nom: 'Entreprise A', email: 'entrepriseA@example.com', password: 'entreprise123' },
      { nom: 'Entreprise B', email: 'entrepriseB@example.com', password: 'entreprise123' },
      { nom: 'Entreprise C', email: 'entrepriseC@example.com', password: 'entreprise123' },
 
    ],
  });

  console.log({ etudiants, equipes, enseignants, equipeEncadrants, sujets, projets, jurys, admins, entreprises });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
  