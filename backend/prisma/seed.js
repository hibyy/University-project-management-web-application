const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

// Helper function to hash passwords
async function hashPassword(password) {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
}

async function main() {
  

  // Hash passwords
  const hashedPassword = await hashPassword('password123');
  const hashedAdminPassword = await hashPassword('admin123');
  const hashedEntreprisePassword = await hashPassword('entreprise123');
  const hashedSaraPassword = await hashPassword('sara123');

  // Seed Admins
  const admins = await prisma.admin.createMany({
    data: [
      {
        nom: 'Admin',
        prenom: 'System',
        email: 'admin@esi-sba.dz',
        password: hashedAdminPassword,
      
      },
      {
        nom: 'Tech',
        prenom: 'Support',
        email: 'tech@esi-sba.dz',
        password: hashedAdminPassword,
     
      }
    ]
  });

  // Seed Entreprises
  const entreprises = await prisma.entreprise.createMany({
    data: [
      {
        nom: 'Djezzy',
        email: 'contact@djezzy.dz',
        password: hashedEntreprisePassword,
        secteur: 'Télécommunications',
        logoUrl: 'https://example.com/logos/djezzy.png'
      },
      {
        nom: 'Sofrecom',
        email: 'rh@sofrecom.dz',
        password: hashedEntreprisePassword,
        secteur: 'Ingénierie IT',
        logoUrl: 'https://example.com/logos/sofrecom.png'
      }
    ]
  });

  // Seed Enseignants
  const enseignants = await prisma.enseignant.createMany({
    data: [
      { 
        nom: 'Houari', 
        prenom: 'Sara', 
        email: 's.houari@esi-sba.dz', 
        password: hashedSaraPassword,
        specialite: 'Base de données'
      },
      { 
        nom: 'Boukhalfa', 
        prenom: 'Mohamed', 
        email: 'm.boukhalfa@esi-sba.dz', 
        password: hashedPassword,
        specialite: 'Réseaux'
      }
    ]
  });

  // Seed Equipes (empty teams first)
  const equipes = await prisma.equipe.createMany({
    data: [
      { status: 'INCOMPLET' },
      { status: 'INCOMPLET' }
    ]
  });

  // Get created teams
  const teamList = await prisma.equipe.findMany();

  // Seed Etudiants with team associations
  const etudiants = await prisma.etudiant.createMany({
    data: [
      { 
        nom: 'Benmohamed', 
        prenom: 'Karim', 
        email: 'k.benmohamed@esi-sba.dz', 
        password: hashedPassword,
        niveau: 2,
        specialite: 'Réseaux',
        skills: ['Cisco', 'Sécurité réseau'],
        equipeId: teamList[0].id,
        chefEquipe: true
      },
      { 
        nom: 'Boucherit', 
        prenom: 'Leila', 
        email: 'l.boucherit@esi-sba.dz', 
        password: hashedPassword,
        niveau: 1,
        specialite: 'IA',
        skills: ['Python', 'Machine Learning'],
        equipeId: teamList[0].id
      },
      { 
        nom: 'Kadri', 
        prenom: 'Youssef', 
        email: 'y.kadri@esi-sba.dz', 
        password: hashedPassword,
        niveau: 3,
        specialite: 'Génie Logiciel',
        skills: ['Java', 'UML'],
        equipeId: teamList[1].id,
        chefEquipe: true
      }
    ]
  });

  // Update teams with required fields
  await prisma.equipe.update({
    where: { id: teamList[0].id },
    data: {
      specialite: 'Réseaux',
      skillsRequired: ['Python', 'Sécurité'],
      niveau: 2
    }
  });

  await prisma.equipe.update({
    where: { id: teamList[1].id },
    data: {
      specialite: 'Génie Logiciel',
      skillsRequired: ['Java', 'UML'],
      niveau: 3
    }
  });

  // Seed Projets
  const projets = await prisma.projet.createMany({
    data: [
      {
        titre: 'Système de gestion de projets',
        description: 'Développement d\'une plateforme de gestion de projets académiques',
        technologies: ['React', 'Node.js', 'Prisma'],
        statut: 'EN_COURS',
        equipeId: teamList[0].id
      },
      {
        titre: 'Application de reconnaissance faciale',
        description: 'Développement d\'une solution de sécurité basée sur l\'IA',
        technologies: ['Python', 'TensorFlow', 'OpenCV'],
        statut: 'PROPOSE',
        equipeId: teamList[1].id
      }
    ]
  });

  console.log('Database seeded successfully!');
  console.log({
    admins: await prisma.admin.findMany(),
    entreprises: await prisma.entreprise.findMany(),
    enseignants: await prisma.enseignant.findMany(),
    equipes: await prisma.equipe.findMany({
      include: { etudiants: true }
    }),
    etudiants: await prisma.etudiant.findMany(),
    projets: await prisma.projet.findMany()
  });
}

main()
  .catch(e => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });