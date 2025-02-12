const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

router.get("/", async (req, res) => {
  try {
    const prescriptions = await prisma.prescription.findMany({
      include: { examination: true },
    });
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ error: "Internal server error." });
  }
});

router.get("/examination/:examinationId", async (req, res) => {
  const { examinationId } = req.params;
  try {
    const prescriptions = await prisma.prescription.findMany({
      where: {
        examinationId: Number(examinationId),
      },
      include: {
        examination: true,
      },
    });

    if (prescriptions.length === 0) {
      return res.status(404).json({ message: "No prescriptions found for this examination" });
    }
    
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ error: "Internal server error." });
  }
});

router.post("/", async (req, res) => {
  try {
    const { description, examinationId } = req.body;

    if (!description || !examinationId) {
      return res.status(400).json({ error: "Description and examinationId are required." });
    }

    const prescription = await prisma.prescription.create({
      data: { description, examinationId },
    });

    res.status(201).json(prescription);
  } catch (error) {
    res.status(500).json({ error: "Internal server error." });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const prescription = await prisma.prescription.findUnique({
      where: { id: parseInt(id) },
      include: { examination: true },
    });

    if (!prescription) return res.status(404).json({ error: "Prescription not found." });

    res.json(prescription);
  } catch (error) {
    res.status(500).json({ error: "Internal server error." });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { description } = req.body;

    const updatedPrescription = await prisma.prescription.update({
      where: { id: parseInt(id) },
      data: { description },
    });

    res.json(updatedPrescription);
  } catch (error) {
    res.status(500).json({ error: "Internal server error." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.prescription.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: "Prescription deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: "Internal server error." });
  }
});

module.exports = router;
