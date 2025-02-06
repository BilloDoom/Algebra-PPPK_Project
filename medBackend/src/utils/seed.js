const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const examinationTypes = [
  { shortName: "GP", fullName: "General Physical Examination" },
  { shortName: "KRV", fullName: "Blood Test" },
  { shortName: "X-RAY", fullName: "X-ray Scan" },
  { shortName: "CT", fullName: "CT Scan" },
  { shortName: "MR", fullName: "MRI Scan" },
  { shortName: "ULTRA", fullName: "Ultrasound" },
  { shortName: "ECG", fullName: "Electrocardiogram" },
  { shortName: "ECHO", fullName: "Echocardiogram" },
  { shortName: "EYE", fullName: "Eye Examination" },
  { shortName: "DERM", fullName: "Dermatological Examination" },
  { shortName: "DENTA", fullName: "Dental Examination" },
  { shortName: "MAMMO", fullName: "Mammography" },
  { shortName: "NEURO", fullName: "Neurological Examination" },
];

async function seedDatabase() {
  console.log("Seeding examination types...");
  let addedCount = 0;

  for (const exam of examinationTypes) {
    const existingExam = await prisma.examinationType.findUnique({
      where: { shortName: exam.shortName },
    });

    if (!existingExam) {
      await prisma.examinationType.create({ data: exam });
      addedCount++;
    }
  }

  console.log(`Seeding complete! ${addedCount} new items added.`);
  await prisma.$disconnect();
}

module.exports = { seedDatabase };
