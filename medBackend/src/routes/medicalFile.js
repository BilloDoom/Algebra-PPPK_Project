const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

router.get("/", async (req, res) => {
  try {
    const medicalFiles = await prisma.medicalFile.findMany({
      include: { examination: true },
    });
    res.json(medicalFiles);
  } catch (error) {
    res.status(500).json({ error: "Internal server error." });
  }
});

router.post("/", async (req, res) => {
  try {
    const { filePath, examinationId } = req.body;

    if (!filePath || !examinationId) {
      return res.status(400).json({ error: "filePath and examinationId are required." });
    }

    const medicalFile = await prisma.medicalFile.create({
      data: { filePath, examinationId },
    });

    res.status(201).json(medicalFile);
  } catch (error) {
    res.status(500).json({ error: "Internal server error." });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const medicalFile = await prisma.medicalFile.findUnique({
      where: { id: parseInt(id) },
      include: { examination: true },
    });

    if (!medicalFile) return res.status(404).json({ error: "Medical file not found." });

    res.json(medicalFile);
  } catch (error) {
    res.status(500).json({ error: "Internal server error." });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { filePath } = req.body;

    const updatedMedicalFile = await prisma.medicalFile.update({
      where: { id: parseInt(id) },
      data: { filePath },
    });

    res.json(updatedMedicalFile);
  } catch (error) {
    res.status(500).json({ error: "Internal server error." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.medicalFile.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: "Medical file deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: "Internal server error." });
  }
});

module.exports = router;
