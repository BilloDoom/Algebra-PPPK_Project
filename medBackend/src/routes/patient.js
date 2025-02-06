const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

// ✅ CREATE a new patient
router.post("/", async (req, res) => {
  try {
    const { firstName, lastName, OIB, dateOfBirth, gender } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !OIB || !dateOfBirth || !gender) {
      return res.status(400).json({ error: "All fields are required." });
    }

    // Convert gender to uppercase to match Prisma enum
    const formattedGender = gender.toUpperCase();

    // Check if gender is valid
    const validGenders = ["MALE", "FEMALE", "OTHER"];
    if (!validGenders.includes(formattedGender)) {
      return res.status(400).json({ error: `Invalid gender value. Must be one of ${validGenders.join(", ")}` });
    }

    // Check if OIB is unique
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
        gender: formattedGender, // Corrected gender value
      },
    });

    res.status(201).json(newPatient);
  } catch (error) {
    console.error("Error creating patient:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});


// ✅ READ all patients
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

// ✅ READ a single patient by ID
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

// ✅ UPDATE a patient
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

    // Check if the updated OIB already exists for another patient
    if (OIB && OIB !== existingPatient.OIB) {
      const OIBExists = await prisma.patient.findUnique({ where: { OIB } });
      if (OIBExists) {
        return res.status(409).json({ error: "OIB already exists." });
      }
    }

    const updatedPatient = await prisma.patient.update({
      where: { id: parseInt(id) },
      data: { firstName, lastName, OIB, dateOfBirth: new Date(dateOfBirth), gender },
    });

    res.json(updatedPatient);
  } catch (error) {
    console.error("Error updating patient:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

// ✅ DELETE a patient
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
