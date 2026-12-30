const path = require("path");
require("dotenv").config({ path: path.resolve(process.cwd(), ".env.local") });
require("dotenv").config({ path: path.resolve(process.cwd(), ".env") });
const { Pool } = require("pg");
const { PrismaPg } = require("@prisma/adapter-pg");
const { PrismaClient } = require("../src/generated/prisma/client.ts");

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const DAYS = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"];
const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "O+", "O-"];

const TEACHER_DATA = [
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
  {
    id: "teacher3",
    username: "teacher3",
    name: "Chinedu",
    surname: "Eze",
    email: "chinedu.eze@school.edu",
    phone: "08034567890",
    address: "Enugu North, Enugu State",
    bloodType: "B+",
    sex: "MALE",
    birthday: new Date("1985-03-11"),
  },
  {
    id: "teacher4",
    username: "teacher4",
    name: "Funke",
    surname: "Balogun",
    email: "funke.balogun@school.edu",
    phone: "08045678901",
    address: "Lekki, Lagos State",
    bloodType: "O+",
    sex: "FEMALE",
    birthday: new Date("1990-07-04"),
  },
  {
    id: "teacher5",
    username: "teacher5",
    name: "Ibrahim",
    surname: "Musa",
    email: "ibrahim.musa@school.edu",
    phone: "08056789012",
    address: "Wuse II, Abuja",
    bloodType: "A-",
    sex: "MALE",
    birthday: new Date("1984-11-28"),
  },
  {
    id: "teacher6",
    username: "teacher6",
    name: "Ngozi",
    surname: "Nwosu",
    email: "ngozi.nwosu@school.edu",
    phone: "08067890123",
    address: "GRA Phase 2, Port Harcourt",
    bloodType: "O-",
    sex: "FEMALE",
    birthday: new Date("1992-01-19"),
  },
  {
    id: "teacher7",
    username: "teacher7",
    name: "Seyi",
    surname: "Ogunleye",
    email: "seyi.ogunleye@school.edu",
    phone: "08078901234",
    address: "Abeokuta, Ogun State",
    bloodType: "AB+",
    sex: "MALE",
    birthday: new Date("1987-06-30"),
  },
  {
    id: "teacher8",
    username: "teacher8",
    name: "Aisha",
    surname: "Bello",
    email: "aisha.bello@school.edu",
    phone: "08089012345",
    address: "Nassarawa, Kano State",
    bloodType: "B+",
    sex: "FEMALE",
    birthday: new Date("1993-04-08"),
  },
  {
    id: "teacher9",
    username: "teacher9",
    name: "Damilola",
    surname: "Ajayi",
    email: "damilola.ajayi@school.edu",
    phone: "08090123456",
    address: "Akure, Ondo State",
    bloodType: "O+",
    sex: "FEMALE",
    birthday: new Date("1989-12-15"),
  },
  {
    id: "teacher10",
    username: "teacher10",
    name: "Kelechi",
    surname: "Onyeka",
    email: "kelechi.onyeka@school.edu",
    phone: "08101234567",
    address: "Owerri, Imo State",
    bloodType: "A+",
    sex: "MALE",
    birthday: new Date("1986-08-23"),
  },
  {
    id: "teacher11",
    username: "teacher11",
    name: "Bolanle",
    surname: "Akinwale",
    email: "bolanle.akinwale@school.edu",
    phone: "08112345678",
    address: "Bodija, Ibadan",
    bloodType: "B-",
    sex: "FEMALE",
    birthday: new Date("1991-02-10"),
  },
  {
    id: "teacher12",
    username: "teacher12",
    name: "Yusuf",
    surname: "Danladi",
    email: "yusuf.danladi@school.edu",
    phone: "08123456789",
    address: "Kaduna South, Kaduna State",
    bloodType: "O+",
    sex: "MALE",
    birthday: new Date("1983-10-05"),
  },
  {
    id: "teacher13",
    username: "teacher13",
    name: "Titilayo",
    surname: "Fashola",
    email: "titilayo.fashola@school.edu",
    phone: "08134567890",
    address: "Surulere, Lagos State",
    bloodType: "A+",
    sex: "FEMALE",
    birthday: new Date("1994-03-27"),
  },
  {
    id: "teacher14",
    username: "teacher14",
    name: "Emeka",
    surname: "Ibe",
    email: "emeka.ibe@school.edu",
    phone: "08145678901",
    address: "Awka, Anambra State",
    bloodType: "O+",
    sex: "MALE",
    birthday: new Date("1988-09-12"),
  },
  {
    id: "teacher15",
    username: "teacher15",
    name: "Hauwa",
    surname: "Suleiman",
    email: "hauwa.suleiman@school.edu",
    phone: "08156789012",
    address: "Gwarinpa, Abuja",
    bloodType: "AB+",
    sex: "FEMALE",
    birthday: new Date("1990-01-31"),
  },
];

const SUBJECT_NAMES = [
  "Mathematics",
  "English Language",
  "Physics",
  "Chemistry",
  "Biology",
  "Geography",
  "History",
  "Computer Science",
  "Economics",
  "Literature",
];

const PARENT_SURNAMES = [
  "Adebayo", "Oluwaseun", "Okafor", "Nwankwo", "Ibrahim",
  "Abubakar", "Ogunbiyi", "Adeola", "Eze", "Okonkwo",
  "Bello", "Sani", "Akinola", "Fadeyi", "Uzoma",
  "Chukwu", "Olawale", "Dada", "Garba", "Lawal",
  "Kalu", "Ojo", "Bakare", "Musa", "Oni",
];

const MALE_FIRST_NAMES = [
  "Ayo", "Tobi", "Chidi", "Emeka", "Sadiq",
  "Femi", "Kola", "Uche", "Dapo", "Bola",
  "Segun", "Nnamdi", "Musa", "Wale", "Gideon",
  "Jide", "Samson", "Victor", "Daniel", "David",
  "Joshua", "Samuel", "Michael", "Emmanuel", "Caleb",
];

const FEMALE_FIRST_NAMES = [
  "Zainab", "Ada", "Chioma", "Kemi", "Tosin",
  "Halima", "Bisi", "Ify", "Yemi", "Ranti",
  "Sade", "Nneka", "Amina", "Nike", "Grace",
  "Esther", "Miriam", "Deborah", "Faith", "Joy",
  "Ruth", "Hannah", "Sarah", "Mercy", "Blessing",
];

const STREETS = [
  "12 Ring Road, Ibadan",
  "45 Allen Avenue, Ikeja",
  "8 Admiralty Way, Lekki",
  "23 Awolowo Road, Ikoyi",
  "17 Wuse Zone 4, Abuja",
  "9 Aba Road, Port Harcourt",
  "31 Bodija Estate, Ibadan",
  "64 Bode Thomas St, Surulere",
  "14 Independence Layout, Enugu",
  "28 Maitama District, Abuja",
];

// Helper to get a date in the current week at a given hour/minute
function weekDate(dayOffset, hour, minute = 0) {
  const now = new Date();
  const d = new Date(now);
  d.setHours(hour, minute, 0, 0);
  d.setDate(now.getDate() + dayOffset);
  return d;
}

async function main() {
  // 1. Admins
  const admins = [];
  for (let i = 1; i <= 2; i++) {
    const admin = await prisma.admin.upsert({
      where: { id: `admin${i}` },
      update: {},
      create: {
        id: `admin${i}`,
        username: `admin${i}`,
      },
    });
    admins.push(admin);
  }

  // 2. Grades (1 - 6)
  const grades = [];
  for (let level = 1; level <= 6; level++) {
    const grade = await prisma.grade.upsert({
      where: { level },
      update: {},
      create: { level },
    });
    grades.push(grade);
  }

  // 3. Subjects
  const subjects = [];
  for (const name of SUBJECT_NAMES) {
    const subject = await prisma.subject.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    subjects.push(subject);
  }

  // 4. Teachers (connected to 2 subjects each)
  const teachers = [];
  for (let i = 0; i < TEACHER_DATA.length; i++) {
    const t = TEACHER_DATA[i];
    const primarySubject = subjects[i % subjects.length];
    const secondarySubject = subjects[(i + 1) % subjects.length];

    const teacher = await prisma.teacher.upsert({
      where: { id: t.id },
      update: {},
      create: {
        ...t,
        subjects: {
          connect: [
            { id: primarySubject.id },
            { id: secondarySubject.id },
          ],
        },
      },
    });
    teachers.push(teacher);
  }

  // 5. Classes (1A - 6A, supervised by first 6 teachers)
  const classes = [];
  for (let i = 0; i < 6; i++) {
    const grade = grades[i];
    const supervisor = teachers[i];
    const classItem = await prisma.class.upsert({
      where: { name: `${grade.level}A` },
      update: { supervisorId: supervisor.id },
      create: {
        name: `${grade.level}A`,
        capacity: 25 + (i % 2) * 5,
        gradeId: grade.id,
        supervisorId: supervisor.id,
      },
    });
    classes.push(classItem);
  }

  // 6. Parents (25)
  const parents = [];
  for (let i = 0; i < 25; i++) {
    const id = `parent${i + 1}`;
    const surname = PARENT_SURNAMES[i];
    const firstName = i % 2 === 0 ? MALE_FIRST_NAMES[i] : FEMALE_FIRST_NAMES[i];
    const parent = await prisma.parent.upsert({
      where: { id },
      update: {},
      create: {
        id,
        username: id,
        name: firstName,
        surname,
        email: `${firstName.toLowerCase()}.${surname.toLowerCase()}${i + 1}@example.com`,
        phone: `090${String(10000000 + i * 111111).slice(0, 8)}`,
        address: STREETS[i % STREETS.length],
      },
    });
    parents.push(parent);
  }

  // 7. Students (50 — 2 per parent, distributed across all 6 classes)
  const students = [];
  for (let i = 0; i < 50; i++) {
    const id = `student${i + 1}`;
    const parentIndex = Math.floor(i / 2);
    const parent = parents[parentIndex];
    const classItem = classes[i % classes.length];
    const isMale = i % 2 === 0;
    const firstName = isMale
      ? MALE_FIRST_NAMES[(i / 2) % MALE_FIRST_NAMES.length]
      : FEMALE_FIRST_NAMES[Math.floor(i / 2) % FEMALE_FIRST_NAMES.length];

    const student = await prisma.student.upsert({
      where: { id },
      update: {},
      create: {
        id,
        username: id,
        name: firstName,
        surname: parent.surname,
        email: `${id}@school.edu`,
        phone: `081${String(50000000 + i * 123456).slice(0, 8)}`,
        address: parent.address,
        bloodType: BLOOD_TYPES[i % BLOOD_TYPES.length],
        sex: isMale ? "MALE" : "FEMALE",
        birthday: new Date(2010 + (i % 6), i % 12, (i % 27) + 1),
        parentId: parent.id,
        classId: classItem.id,
        gradeId: classItem.gradeId,
      },
    });
    students.push(student);
  }

  // 8. Lessons (30 — 6 per weekday, guarded so re-running never duplicates)
  let lessons = await prisma.lesson.findMany({ orderBy: { id: "asc" } });
  if (lessons.length === 0) {
    for (let i = 0; i < 30; i++) {
      const subject = subjects[i % subjects.length];
      const classItem = classes[i % classes.length];
      const teacher = teachers[i % teachers.length];
      const dayIndex = i % DAYS.length;
      const startHour = 8 + (i % 6);

      const lesson = await prisma.lesson.create({
        data: {
          name: `${subject.name} - ${classItem.name}`,
          day: DAYS[dayIndex],
          startTime: weekDate(dayIndex, startHour, 0),
          endTime: weekDate(dayIndex, startHour + 1, 0),
          subjectId: subject.id,
          classId: classItem.id,
          teacherId: teacher.id,
        },
      });
      lessons.push(lesson);
    }
  }

  // 9. Exams (10)
  let exams = await prisma.exam.findMany({ orderBy: { id: "asc" } });
  if (exams.length === 0) {
    for (let i = 0; i < 10; i++) {
      const lesson = lessons[i % lessons.length];
      const exam = await prisma.exam.create({
        data: {
          title: `${SUBJECT_NAMES[i % SUBJECT_NAMES.length]} Mid-Term Exam`,
          startTime: weekDate(i + 1, 9, 0),
          endTime: weekDate(i + 1, 11, 0),
          lessonId: lesson.id,
        },
      });
      exams.push(exam);
    }
  }

  // 10. Assignments (10)
  let assignments = await prisma.assignment.findMany({ orderBy: { id: "asc" } });
  if (assignments.length === 0) {
    for (let i = 0; i < 10; i++) {
      const lesson = lessons[(i + 5) % lessons.length];
      const assignment = await prisma.assignment.create({
        data: {
          title: `${SUBJECT_NAMES[(i + 2) % SUBJECT_NAMES.length]} Homework ${i + 1}`,
          startDate: weekDate(i - 2, 8, 0),
          dueDate: weekDate(i + 5, 23, 59),
          lessonId: lesson.id,
        },
      });
      assignments.push(assignment);
    }
  }

  // 11. Results (10 — 5 exam results, 5 assignment results)
  const existingResults = await prisma.result.count();
  if (existingResults === 0) {
    const scores = [88, 74, 92, 65, 81, 79, 95, 68, 84, 72];
    for (let i = 0; i < 10; i++) {
      await prisma.result.create({
        data: {
          score: scores[i],
          studentId: students[i].id,
          ...(i < 5
            ? { examId: exams[i % exams.length].id }
            : { assignmentId: assignments[(i - 5) % assignments.length].id }),
        },
      });
    }
  }

  // 12. Attendance (20 records)
  const existingAttendance = await prisma.attendance.count();
  if (existingAttendance === 0) {
    for (let i = 0; i < 20; i++) {
      await prisma.attendance.create({
        data: {
          date: weekDate(-(i % 5), 8, 30),
          present: i % 5 !== 0,
          studentId: students[i % students.length].id,
          lessonId: lessons[i % lessons.length].id,
        },
      });
    }
  }

  // 13. Events (5)
  const existingEvents = await prisma.event.count();
  if (existingEvents === 0) {
    const eventsData = [
      {
        title: "Inter-House Sports Day",
        description: "Annual athletics and track competition across all school houses.",
        startTime: weekDate(3, 9, 0),
        endTime: weekDate(3, 15, 0),
        classId: null,
      },
      {
        title: "Science & Tech Fair",
        description: "Student exhibitions showcasing physics, chemistry, and coding projects.",
        startTime: weekDate(6, 10, 0),
        endTime: weekDate(6, 14, 0),
        classId: classes[2].id,
      },
      {
        title: "PTA General Meeting",
        description: "Term review and academic progress discussion with parents.",
        startTime: weekDate(8, 11, 0),
        endTime: weekDate(8, 13, 0),
        classId: null,
      },
      {
        title: "Literary & Debate Contest",
        description: "Inter-class debate rounds in the main assembly hall.",
        startTime: weekDate(10, 12, 0),
        endTime: weekDate(10, 14, 30),
        classId: classes[4].id,
      },
      {
        title: "Cultural Heritage Day",
        description: "Celebrating music, attire, and traditions across communities.",
        startTime: weekDate(14, 9, 30),
        endTime: weekDate(14, 15, 30),
        classId: null,
      },
    ];

    for (const event of eventsData) {
      await prisma.event.create({ data: event });
    }
  }

  // 14. Announcements (5)
  const existingAnnouncements = await prisma.announcement.count();
  if (existingAnnouncements === 0) {
    const announcementsData = [
      {
        title: "Mid-Term Break Schedule",
        description: "School will close on Thursday for the mid-term break and resume on Monday.",
        date: weekDate(-1, 8, 0),
        classId: null,
      },
      {
        title: "Mathematics Extra Coaching",
        description: "Optional revision clinic holds every Tuesday at 3:30 PM in Room 104.",
        date: weekDate(0, 9, 0),
        classId: classes[0].id,
      },
      {
        title: "Library Book Returns",
        description: "All borrowed textbooks should be returned before the end of next week.",
        date: weekDate(1, 10, 0),
        classId: null,
      },
      {
        title: "Lab Safety Briefing",
        description: "Mandatory safety orientation before Chemistry practical assessments begin.",
        date: weekDate(2, 11, 0),
        classId: classes[3].id,
      },
      {
        title: "Uniform Inspection Reminder",
        description: "Students are reminded to wear complete school uniforms from Monday onward.",
        date: weekDate(3, 8, 0),
        classId: null,
      },
    ];

    for (const announcement of announcementsData) {
      await prisma.announcement.create({ data: announcement });
    }
  }

  // 15. Finance (12 months income + expense)
  const existingFinance = await prisma.finance.count();
  if (existingFinance === 0) {
    const monthlyFinance = [
      { month: "Jan", income: 4200, expense: 2400 },
      { month: "Feb", income: 3600, expense: 1950 },
      { month: "Mar", income: 4800, expense: 3100 },
      { month: "Apr", income: 3900, expense: 2800 },
      { month: "May", income: 5100, expense: 3200 },
      { month: "Jun", income: 4500, expense: 2900 },
      { month: "Jul", income: 3800, expense: 2600 },
      { month: "Aug", income: 4100, expense: 2750 },
      { month: "Sep", income: 5400, expense: 3300 },
      { month: "Oct", income: 4700, expense: 3000 },
      { month: "Nov", income: 4300, expense: 2850 },
      { month: "Dec", income: 4950, expense: 3400 },
    ];

    for (const row of monthlyFinance) {
      await prisma.finance.createMany({
        data: [
          {
            title: `${row.month} Tuition & Fees`,
            amount: row.income,
            type: "INCOME",
            month: row.month,
            year: 2026,
          },
          {
            title: `${row.month} Operations & Salaries`,
            amount: row.expense,
            type: "EXPENSE",
            month: row.month,
            year: 2026,
          },
        ],
      });
    }
  }

  console.log(
    `Seeding completed! Admins: ${admins.length}, Grades: ${grades.length}, Classes: ${classes.length}, Subjects: ${subjects.length}, Teachers: ${teachers.length}, Parents: ${parents.length}, Students: ${students.length}, Lessons: ${lessons.length}, Exams: ${exams.length}, Assignments: ${assignments.length}`
  );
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
