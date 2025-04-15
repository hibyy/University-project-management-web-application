const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

// Hash password helper function
async function hashPassword(password) {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
}

async function main() {
  // Supprimer toutes les données existantes dans l'ordre inverse des dépendances
  await prisma.sujet.deleteMany();
  await prisma.equipeEncadrants.deleteMany();
  await prisma.projet.deleteMany();
  await prisma.jury.deleteMany();
  await prisma.etudiant.deleteMany();
  await prisma.equipe.deleteMany();
  await prisma.enseignant.deleteMany();
  await prisma.admin.deleteMany();
  await prisma.entreprise.deleteMany();

  // Hash passwords
  const hashedPassword = await hashPassword('password123');
  const hashedAdminPassword = await hashPassword('admin123');
  const hashedEntreprisePassword = await hashPassword('entreprise123');
  const hashedSaraPassword = await hashPassword('sara123');

  // Seed Etudiant
  const etudiants = await prisma.etudiant.createMany({
    data: [
      { 
        nom: 'Dupont', 
        prenom: 'Jean', 
        email: 'jean.dupont@example.com', 
        password: hashedPassword, 
        niveau: 1, 
        specialite: 'Informatique',
        skills: ['JavaScript', 'TypeScript'],
        profileImageUrl: 'https://example.com/images/jean.jpg'
      },
      { 
        nom: 'Martin', 
        prenom: 'Alice', 
        email: 'alice.martin@example.com', 
        password: hashedPassword, 
        niveau: 2, 
        specialite: 'Mathématiques',
        skills: ['Python', 'Data Analysis'],
        profileImageUrl: 'https://example.com/images/alice.jpg'
      },
      { 
        nom: 'Bernard', 
        prenom: 'Luc', 
        email: 'luc.bernard@example.com', 
        password: hashedPassword, 
        niveau: 3, 
        specialite: 'Physique',
        skills: ['Physics', 'Mathematics'],
        profileImageUrl: 'https://example.com/images/luc.jpg'
      },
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
      { 
        nom: 'Leroy', 
        prenom: 'Sophie', 
        email: 'sophie.leroy@example.com', 
        password: hashedPassword 
      },
      { 
        nom: 'Moreau', 
        prenom: 'Pierre', 
        email: 'pierre.moreau@example.com', 
        password: hashedPassword 
      },
      { 
        nom: 'Petit', 
        prenom: 'Nathalie', 
        email: 'nathalie.petit@example.com', 
        password: hashedPassword 
      },
      { 
        nom: 'Sara', 
        prenom: 'Houari', 
        email: 'S.houari@esi-sba.dz', 
        password: hashedSaraPassword 
      },
    ]
  });

  // ... rest of your seeding code remains the same ...
  // Just replace all plain text passwords with hashedPassword variables

  console.log('Database seeded successfully with hashed passwords!');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });