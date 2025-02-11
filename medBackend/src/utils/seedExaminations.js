const { PrismaClient } = require('@prisma/client');
const { faker } = require('@faker-js/faker');

const prisma = new PrismaClient();

async function seedExaminations(historyRange = [1, 5]) {
  try {
    // Get all patients, doctors, and examination types
    const patients = await prisma.patient.findMany();
    const doctors = await prisma.doctor.findMany();
    const examinationTypes = await prisma.examinationType.findMany();

    if (patients.length === 0 || doctors.length === 0 || examinationTypes.length === 0) {
      console.log('No patients, doctors, or examination types found in the database.');
      return;
    }

    // Create random examinations for each patient
    for (const patient of patients) {
      const numExaminations = faker.number.int({
        min: historyRange[0],
        max: historyRange[1],
      });

      const examinations = [];

      for (let i = 0; i < numExaminations; i++) {
        const randomExaminationType = faker.helpers.arrayElement(examinationTypes);
        const randomDoctor = faker.helpers.arrayElement(doctors);

        const examinationDate = faker.date.past(2); // Random examination date within the past 2 years

        examinations.push({
          examinationTypeId: randomExaminationType.id,
          dateTime: examinationDate,
          patientId: patient.id,
          doctorId: randomDoctor.id,
        });
      }

      // Insert the examinations for the current patient
      await prisma.examination.createMany({
        data: examinations,
        skipDuplicates: true, // Avoid duplicates
      });
    }

    console.log(`Random examinations for each patient inserted successfully.`);
  } catch (error) {
    console.error('Error inserting examinations:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Run the function to insert random examinations for all patients
seedExaminations([1, 5]); // For example, each patient will get between 1 to 5 examinations
