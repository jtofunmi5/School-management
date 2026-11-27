require("dotenv").config();
const { Pool } = require("pg");
const { PrismaPg } = require("@prisma/adapter-pg");
const { PrismaClient } = require("../src/generated/prisma/client.ts");

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  // 1. Seed Admin records
  await prisma.admin.upsert({
    where: { id: "admin1" },
    update: {},
    create: {
      id: "admin1",
      username: "admin1",
    },
  });

  await prisma.admin.upsert({
    where: { id: "admin2" },
    update: {},
    create: {
      id: "admin2",
      username: "admin2",
    },
  });

  console.log("Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });