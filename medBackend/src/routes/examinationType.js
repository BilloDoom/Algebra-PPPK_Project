const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

// Get all examination types
router.get("/", async (req, res) => {
  try {
    const examinationTypes = await prisma.examinationType.findMany();
    res.json(examinationTypes);
  } catch (error) {
    console.error("Error fetching examination types:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get a specific examination type by ID
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const examinationType = await prisma.examinationType.findUnique({
      where: { id: parseInt(id) },
    });

    if (!examinationType) {
      return res.status(404).json({ error: "Examination type not found" });
    }

    res.json(examinationType);
  } catch (error) {
    console.error("Error fetching examination type:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
