const express = require("express");
const Minio = require("minio");
const multer = require("multer");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();
const bucket = process.env.MINIO_BUCKET;

const minioClient = new Minio.Client({
  endPoint: process.env.MINIO_ENDPOINT,
  port: parseInt(process.env.MINIO_PORT),
  useSSL: false,
  accessKey: process.env.MINIO_ACCESS_KEY,
  secretKey: process.env.MINIO_SECRET_KEY,
});

async function ensureBucketExists() {
  const exists = await minioClient.bucketExists(bucket);
  if (!exists) {
    await minioClient.makeBucket(bucket, "us-east-1");
  }
}

ensureBucketExists()

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const { examinationId } = req.body;
    const fileName = `${Date.now()}_${req.file.originalname}`;

    await minioClient.putObject(bucket, fileName, req.file.buffer, req.file.size, {
      "Content-Type": req.file.mimetype,
    });

    const fileUrl = `http://localhost:9000/${bucket}/${fileName}`;

    await prisma.medicalFile.create({
      data: {
        examinationId: parseInt(examinationId),
        filePath: fileUrl
      },
    });

    res.status(201).json({ message: "File uploaded successfully", fileUrl });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: "File upload failed" });
  }
});

router.get("/examination/:examinationId", async (req, res) => {
  try {
    const { examinationId } = req.params;

    const files = await prisma.medicalFile.findMany({
      where: { examinationId: parseInt(examinationId) },
    });

    res.json(files);
  } catch (error) {
    console.error("Fetch error:", error);
    res.status(500).json({ error: "Failed to fetch files" });
  }
});

router.get("/all", async (req, res) => {
  try {
    const files = await prisma.medicalFile.findMany({
      include: {
        examination: true,
      },
    });

    res.json(files);
  } catch (error) {
    console.error("Fetch all error:", error);
    res.status(500).json({ error: "Failed to fetch medical files" });
  }
});


module.exports = router;