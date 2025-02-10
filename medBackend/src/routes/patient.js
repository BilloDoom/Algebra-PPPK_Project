const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

/**
 * Create a new patient
 */
router.post("/", async (req, res) => {
  try {
    const { firstName, lastName, OIB, dateOfBirth, gender } = req.body;

    if (!firstName || !lastName || !OIB || !dateOfBirth || !gender) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const formattedGender = gender.toUpperCase();
    const validGenders = ["MALE", "FEMALE", "OTHER"];

    if (!/^\d{11}$/.test(OIB)) {
      return res.status(400).json({ error: "OIB must be exactly 11 digits." });
    }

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

/**
 * Get all patients (optionally expanded with ?expand=true)
 */
router.get("/", async (req, res) => {
  try {
    const expand = req.query.expand === "true"; // Check for ?expand=true

    const patients = await prisma.patient.findMany({
      include: expand
        ? {
          medicalHistory: { include: { disease: true } },
          examinations: { include: { examinationType: true, doctor: true } },
          Doctor: { select: { id: true, firstName: true, lastName: true, email: true } },
        }
        : {},
    });

    res.json(patients);
  } catch (error) {
    console.error("Error fetching patients:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

/**
 * Get a single patient by ID (optionally expanded with ?expand=true)
 */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const expand = req.query.expand === "true";

    const patient = await prisma.patient.findUnique({
      where: { id: parseInt(id) },
      include: expand
        ? {
          medicalHistory: { include: { disease: true } },
          examinations: { include: { examinationType: true, doctor: true, prescriptions: true } },
          Doctor: { select: { id: true, firstName: true, lastName: true, email: true } },
        }
        : {},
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

/**
 * Get a patient's full medical history
 */
router.get("/:id/medical-history", async (req, res) => {
  try {
    const { id } = req.params;

    const medicalHistory = await prisma.medicalHistory.findMany({
      where: { patientId: parseInt(id) },
      include: { disease: true },
    });

    res.json(medicalHistory);
  } catch (error) {
    console.error("Error fetching medical history:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

/**
 * Get a patient's examinations with details
 */
router.get("/:id/examinations", async (req, res) => {
  try {
    const { id } = req.params;

    const examinations = await prisma.examination.findMany({
      where: { patientId: parseInt(id) },
      include: {
        examinationType: true,
        doctor: { select: { firstName: true, lastName: true, email: true } },
        prescriptions: true,
        medicalFiles: true,
      },
    });

    res.json(examinations);
  } catch (error) {
    console.error("Error fetching examinations:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

/**
 * Get a patient's assigned doctors
 */
router.get("/:id/doctors", async (req, res) => {
  try {
    const { id } = req.params;

    const doctors = await prisma.patient
      .findUnique({
        where: { id: parseInt(id) },
        select: { Doctor: { select: { id: true, firstName: true, lastName: true, email: true } } },
      })
      .then((data) => data?.Doctor || []);

    res.json(doctors);
  } catch (error) {
    console.error("Error fetching doctors:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

/**
 * Update a patient
 */
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, OIB, dateOfBirth, gender } = req.body;

    const existingPatient = await prisma.patient.findUnique({ where: { id: parseInt(id) } });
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

/**
 * Delete a patient
 */
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const existingPatient = await prisma.patient.findUnique({ where: { id: parseInt(id) } });
    if (!existingPatient) {
      return res.status(404).json({ error: "Patient not found." });
    }

    await prisma.patient.delete({ where: { id: parseInt(id) } });

    res.json({ message: "Patient deleted successfully." });
  } catch (error) {
    console.error("Error deleting patient:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

module.exports = router;
