const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

router.post("/", async (req, res) => {
  try {
    const { firstName, lastName, OIB, dateOfBirth, gender } = req.body;

    if (!firstName || !lastName || !OIB || !dateOfBirth || !gender) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const formattedGender = gender.toUpperCase();

    const validGenders = ["MALE", "FEMALE", "OTHER"];
    if (!validGenders.includes(formattedGender)) {
      return res.status(400).json({ error: `Invalid gender value. Must be one of ${validGenders.join(", ")}` });
    }

    const existingPatient = await prisma.patient.findUnique({ where: { OIB } });
    if (existingPatient) {
      return res.status(409).json({ error: "OIB already exists." });
    }

    const newPatient = await prisma.patient.create({
      data: {
        firstName,
        lastName,
        OIB,
        dateOfBirth: new Date(dateOfBirth),
        gender: formattedGender,
      },
    });

    res.status(201).json(newPatient);
  } catch (error) {
    console.error("Error creating patient:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

router.get("/", async (req, res) => {
  try {
    const patients = await prisma.patient.findMany({
      include: { medicalHistory: true, examinations: true, Doctor: true },
    });
    res.json(patients);
  } catch (error) {
    console.error("Error fetching patients:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: "Patient ID is required." });
    }

    const patient = await prisma.patient.findUnique({
      where: { id: parseInt(id) },
      include: { medicalHistory: true, examinations: true, Doctor: true },
    });

    if (!patient) {
      return res.status(404).json({ error: "Patient not found." });
    }

    res.json(patient);
  } catch (error) {
    console.error("Error fetching patient:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, OIB, dateOfBirth, gender } = req.body;

    if (!id) {
      return res.status(400).json({ error: "Patient ID is required." });
    }

    const existingPatient = await prisma.patient.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingPatient) {
      return res.status(404).json({ error: "Patient not found." });
    }

    const formattedGender = gender.toUpperCase();

    const validGenders = ["MALE", "FEMALE", "OTHER"];
    if (!validGenders.includes(formattedGender)) {
      return res.status(400).json({ error: `Invalid gender value. Must be one of ${validGenders.join(", ")}` });
    }

    if (OIB && OIB !== existingPatient.OIB) {
      const OIBExists = await prisma.patient.findUnique({ where: { OIB } });
      if (OIBExists) {
        return res.status(409).json({ error: "OIB already exists." });
      }
    }

    const updatedPatient = await prisma.patient.update({
      where: { id: parseInt(id) },
      data: { firstName, lastName, OIB, dateOfBirth: new Date(dateOfBirth), gender: formattedGender },
    });

    res.json(updatedPatient);
  } catch (error) {
    console.error("Error updating patient:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: "Patient ID is required." });
    }

    const existingPatient = await prisma.patient.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingPatient) {
      return res.status(404).json({ error: "Patient not found." });
    }

    await prisma.patient.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: "Patient deleted successfully." });
  } catch (error) {
    console.error("Error deleting patient:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

module.exports = router;