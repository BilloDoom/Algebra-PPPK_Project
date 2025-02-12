const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

router.get("/", async (req, res) => {
    try {
        const histories = await prisma.medicalHistory.findMany({ include: { disease: true, patient: true } });
        res.json(histories);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving medical histories", error });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const history = await prisma.medicalHistory.findUnique({ where: { id: parseInt(req.params.id) }, include: { disease: true, patient: true } });
        if (!history) return res.status(404).json({ message: "Medical history not found" });
        res.json(history);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving medical history", error });
    }
});

router.get("/patient/:patientId", async (req, res) => {
    try {
        const histories = await prisma.medicalHistory.findMany({
            where: { patientId: parseInt(req.params.patientId) },
            include: { disease: true, patient: true }
        });
        res.json(histories);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving medical histories", error });
    }
});

router.post("/", async (req, res) => {
    try {
        const { diseaseId, patientId, startDate, endDate } = req.body;
        const newHistory = await prisma.medicalHistory.create({
            data: {
                diseaseId: parseInt(diseaseId, 10),
                patientId: parseInt(patientId, 10),
                startDate: new Date(startDate),
                endDate: endDate ? new Date(endDate) : null
            }
        });
        res.status(201).json(newHistory);
    } catch (error) {
        res.status(500).json({ message: "Error creating medical history", error });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const updatedHistory = await prisma.medicalHistory.update({
            where: { id: parseInt(req.params.id) },
            data: req.body
        });
        res.json(updatedHistory);
    } catch (error) {
        res.status(500).json({ message: "Error updating medical history", error });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        await prisma.medicalHistory.delete({ where: { id: parseInt(req.params.id) } });
        res.json({ message: "Medical history deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting medical history", error });
    }
});

module.exports = router;