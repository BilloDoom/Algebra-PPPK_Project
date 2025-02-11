const { PrismaClient } = require('@prisma/client');
const { faker } = require('@faker-js/faker');

const prisma = new PrismaClient();

async function seedPatients(count = 10) {
  try {
    const patients = [];

    for (let i = 0; i < count; i++) {
      patients.push({
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        OIB: faker.string.numeric(11),
        dateOfBirth: faker.date.birthdate({ min: 18, max: 80, mode: 'age' }),
        gender: faker.helpers.arrayElement(['MALE', 'FEMALE', 'OTHER']),
      });
    }

    await prisma.patient.createMany({
      data: patients,
      skipDuplicates: true,
    });

    console.log(`${count} random patients inserted successfully.`);
  } catch (error) {
    console.error('Error inserting patients:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedPatients(20);
