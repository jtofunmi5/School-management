const path = require("path");
require("dotenv").config({ path: path.resolve(process.cwd(), ".env.local") });
require("dotenv").config({ path: path.resolve(process.cwd(), ".env") });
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

  // 2. Seed Teacher records
  const teachers = [
    {
      id: "teacher1",
      username: "teacher1",
      name: "Tunde",
      surname: "Adeyemi",
      email: "tunde.adeyemi@school.edu",
      phone: "08012345678",
      address: "Ibadan, Oyo State",
      bloodType: "O+",
      sex: "MALE",
      birthday: new Date("1988-05-14"),
    },
    {
      id: "teacher2",
      username: "teacher2",
      name: "Amaka",
      surname: "Okafor",
      email: "amaka.okafor@school.edu",
      phone: "08023456789",
      address: "Ikeja, Lagos State",
      bloodType: "A+",
      sex: "FEMALE",
      birthday: new Date("1991-09-22"),
    },
  ];

  for (const teacher of teachers) {
    await prisma.teacher.upsert({
      where: { id: teacher.id },
      update: {},
      create: teacher,
    });
  }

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