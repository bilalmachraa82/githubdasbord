import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function createUser() {
  const hashedPassword = await bcrypt.hash('EUsourico82!', 10);
  
  const existing = await prisma.user.findUnique({
    where: { email: 'bilal.machraa@gmail.com' }
  });
  
  if (existing) {
    await prisma.user.update({
      where: { email: 'bilal.machraa@gmail.com' },
      data: { password: hashedPassword }
    });
    console.log('✅ Conta atualizada: bilal.machraa@gmail.com');
  } else {
    await prisma.user.create({
      data: {
        email: 'bilal.machraa@gmail.com',
        name: 'Bilal Machraa',
        password: hashedPassword
      }
    });
    console.log('✅ Conta criada: bilal.machraa@gmail.com');
  }
  
  await prisma.$disconnect();
}

createUser().catch(console.error);
