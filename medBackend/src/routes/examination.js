const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

// Get examinations for a patient
router.get("/:patientId", async (req, res) => {
  const { patientId } = req.params;
  const examinations = await prisma.examination.findMany({
    where: { patientId: parseInt(patientId) },
    include: { prescriptions: true, medicalFiles: true },
  });
  res.json(examinations);
});

// Add a new examination
router.post("/", async (req, res) => {
  const { type, dateTime, patientId } = req.body;
  const examination = await prisma.examination.create({
    data: { type, dateTime, patientId },
  });
  res.json(examination);
});

module.exports = router;
