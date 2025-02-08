const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

router.get("/", async (req, res) => {
  try {
    const diseases = await prisma.disease.findMany({
      include: { medicalHistories: true },
    });
    res.json(diseases);
  } catch (error) {
    console.error("Error fetching diseases:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const disease = await prisma.disease.findUnique({
      where: { id: parseInt(id) },
      include: { medicalHistories: true },
    });

    if (!disease) {
      return res.status(404).json({ error: "Disease not found." });
    }

    res.json(disease);
  } catch (error) {
    console.error("Error fetching disease:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Disease name is required." });
    }

    const disease = await prisma.disease.create({
      data: { name },
    });

    res.status(201).json(disease);
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({ error: "Disease name already exists." });
    }
    console.error("Error creating disease:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Disease name is required." });
    }

    const disease = await prisma.disease.update({
      where: { id: parseInt(id) },
      data: { name },
    });

    res.json(disease);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Disease not found." });
    }
    console.error("Error updating disease:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.disease.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: "Disease deleted successfully." });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Disease not found." });
    }
    console.error("Error deleting disease:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

module.exports = router;
