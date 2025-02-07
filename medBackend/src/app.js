const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { seedDatabase } = require("./utils/seed");

const app = express();

app.use(cors());
app.use(bodyParser.json());

const patientRoutes = require("./routes/patient.js");
const examinationRoutes = require("./routes/examination.js");
const examinationTypeRoutes = require("./routes/examinationType.js");
const medicalHistoryRoutes = require("./routes/medicalHistory.js")
const authRoutes = require("./routes/auth.js");

app.use("/api/patients", patientRoutes);
app.use("/api/examinations", examinationRoutes);
app.use("/api/examination-types", examinationTypeRoutes);
app.use("/api/medical-history", medicalHistoryRoutes);
app.use("/auth", authRoutes);

(async () => {
    if (process.env.NODE_ENV !== "development") {
        try {
            await seedDatabase();
        } catch (error) {
            console.error("Error during database seeding:", error);
        }
    }
})();

module.exports = app;
