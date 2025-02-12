const { PrismaClient } = require('@prisma/client');
const { faker } = require('@faker-js/faker');

const prisma = new PrismaClient();

async function seedDiseases(count = 20) {
  try {
    const diseases = [];

    for (let i = 0; i < count; i++) {
      const diseaseName = faker.commerce.productName();
      diseases.push({
        name: diseaseName,
      });
    }

    await prisma.disease.createMany({
      data: diseases,
      skipDuplicates: true,
    });

    console.log(`${count} diseases inserted successfully.`);
  } catch (error) {
    console.error('Error inserting diseases:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedDiseases(20);
