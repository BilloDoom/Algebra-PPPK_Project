const { PrismaClient } = require('@prisma/client');
const { faker } = require('@faker-js/faker');

const prisma = new PrismaClient();

async function seedMedicalHistory(count = 10, historyRange = [1, 5]) {
  try {
    const patients = await prisma.patient.findMany();
    const diseases = await prisma.disease.findMany();

    if (patients.length === 0 || diseases.length === 0) {
      console.log('No patients or diseases found in the database.');
      return;
    }

    for (const patient of patients) {
      const numHistories = faker.number.int({
        min: historyRange[0],
        max: historyRange[1],
      });

      const medicalHistories = [];

      for (let i = 0; i < numHistories; i++) {
        const randomDisease = faker.helpers.arrayElement(diseases);

        const startDate = faker.date.past(10);
        const shouldHaveEndDate = Math.random() > 0.3;

        const endDate = shouldHaveEndDate ? faker.date.recent(5) : null;

        medicalHistories.push({
          diseaseId: randomDisease.id,
          patientId: patient.id,
          startDate: startDate,
          endDate: endDate,
        });
      }

      await prisma.medicalHistory.createMany({
        data: medicalHistories,
        skipDuplicates: true,
      });
    }

    console.log(`Random medical histories for each patient inserted successfully.`);
  } catch (error) {
    console.error('Error inserting medical histories:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedMedicalHistory(20, [1, 5]);
