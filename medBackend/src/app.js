const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { seedDatabase } = require("./utils/seed");

const app = express();

app.use(cors());
app.use(bodyParser.json());

const patientRoutes = require("./routes/patient");
const examinationRoutes = require("./routes/examination");
const examinationTypeRoutes = require("./routes/examinationType");
const authRoutes = require("./routes/auth");

app.use("/api/patients", patientRoutes);
app.use("/api/examinations", examinationRoutes);
app.use("/api/examination-types", examinationTypeRoutes);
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
