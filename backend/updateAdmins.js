const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function updateAdmins() {
  await prisma.admin.updateMany({
    where: { 
      OR: [
        { nom: null },
        { prenom: null }
      ]
    },
    data: {
      nom: 'anaAdmin',
      prenom: 'adminANA'
    }
  })
  console.log('Admin records updated')
}

updateAdmins()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect())