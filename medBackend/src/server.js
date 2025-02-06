const app = require("./app");
const PORT = process.env.PORT || 5000;
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function checkDatabaseConnection() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log("Connected to Tembo PostgreSQL successfully!");
  } catch (error) {
    console.error("Failed to connect to Tembo PostgreSQL:", error.message);
    process.exit();
  }
}

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

checkDatabaseConnection()