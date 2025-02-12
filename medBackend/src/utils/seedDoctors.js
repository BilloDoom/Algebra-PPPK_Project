const { PrismaClient } = require('@prisma/client');
const { faker } = require('@faker-js/faker');

const prisma = new PrismaClient();

async function seedDoctors(count = 20) {
  try {
    const doctors = [];

    for (let i = 0; i < count; i++) {
      const firstName = faker.person.firstName();
      const lastName = faker.person.lastName();
      const email = faker.internet.email(firstName, lastName);
      const password = faker.internet.password();

      doctors.push({
        firstName,
        lastName,
        email,
        password,
      });
    }

    await prisma.doctor.createMany({
      data: doctors,
      skipDuplicates: true,
    });

    console.log(`${count} doctors inserted successfully.`);
  } catch (error) {
    console.error('Error inserting doctors:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedDoctors(20);
