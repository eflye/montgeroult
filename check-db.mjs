import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const orgs = await prisma.organization.findMany({
    select: { id: true, name: true, slug: true }
  });
  
  console.log('\n📋 Organisations:');
  orgs.forEach(org => {
    console.log(`  - ${org.name} (slug: ${org.slug})`);
  });
  
  const users = await prisma.user.findMany({
    select: { id: true, email: true, name: true }
  });
  
  console.log('\n👤 Utilisateurs:');
  users.forEach(user => {
    console.log(`  - ${user.email} (${user.name || 'sans nom'})`);
  });
  
  const members = await prisma.member.findMany({
    include: {
      user: { select: { email: true } },
      organization: { select: { slug: true } }
    }
  });
  
  console.log('\n👥 Membres:');
  members.forEach(member => {
    console.log(`  - ${member.user.email} → ${member.organization.slug} (${member.role})`);
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
