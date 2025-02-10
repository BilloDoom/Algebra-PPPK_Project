const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

router.get("/", async (req, res) => {
  try {
    const examinations = await prisma.examination.findMany({
      include: {
        patient: true,
        doctor: true,
        examinationType: true,
        prescriptions: true,
        medicalFiles: true,
      },
    });
    res.json(examinations);
  } catch (error) {
    res.status(500).json({ error: "Error retrieving examinations", details: error.message });
  }
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const examination = await prisma.examination.findUnique({
      where: { id: parseInt(id) },
      include: {
        patient: true,
        doctor: true,
        examinationType: true,
        prescriptions: true,
        medicalFiles: true,
      },
    });
    if (!examination) return res.status(404).json({ error: "Examination not found" });
    res.json(examination);
  } catch (error) {
    res.status(500).json({ error: "Error retrieving examination", details: error.message });
  }
});

router.post("/", async (req, res) => {
  const { examinationTypeId, dateTime, patientId, doctorId } = req.body;

  try {
    const newExamination = await prisma.examination.create({
      data: {
        examinationTypeId: parseInt(examinationTypeId),
        dateTime: new Date(dateTime),
        patientId: parseInt(patientId),
        doctorId: parseInt(doctorId),
      },
    });
    res.status(201).json(newExamination);
  } catch (error) {
    res.status(400).json({ error: "Error creating examination", details: error.message });
  }
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { examinationTypeId, dateTime, patientId, doctorId } = req.body;

  try {
    const existingExamination = await prisma.examination.findUnique({ where: { id: parseInt(id) } });
    if (!existingExamination) return res.status(404).json({ error: "Examination not found" });

    const updatedExamination = await prisma.examination.update({
      where: { id: parseInt(id) },
      data: { examinationTypeId, dateTime: new Date(dateTime), patientId, doctorId },
    });

    res.json(updatedExamination);
  } catch (error) {
    res.status(500).json({ error: "Error updating examination", details: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const existingExamination = await prisma.examination.findUnique({ where: { id: parseInt(id) } });
    if (!existingExamination) return res.status(404).json({ error: "Examination not found" });

    await prisma.examination.delete({ where: { id: parseInt(id) } });
    res.json({ message: "Examination deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting examination", details: error.message });
  }
});

module.exports = router;