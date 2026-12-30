import StudentCard from "@/components/StudentCard";
import DataPiechart from "@/components/DataPiechart";
import AttendanceChart from "@/components/AttendanceChart";
import FinanceChart from "@/components/FinanceChart";
import EventCalender from "@/components/EventCalender";
import Announcement from "@/components/Announcement";
import prisma from "@/lib/prisma";

const formatTime = (value) =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const MONTH_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export default async function Page() {
  const [
    studentCount,
    parentCount,
    teacherCount,
    adminCount,
    studentSexGroups,
    rawEvents,
    announcements,
    attendanceRecords,
    financeRecords,
  ] = await prisma.$transaction([
    prisma.student.count(),
    prisma.parent.count(),
    prisma.teacher.count(),
    prisma.admin.count(),
    prisma.student.groupBy({
      by: ["sex"],
      _count: true,
    }),
    prisma.event.findMany({
      take: 6,
      orderBy: { startTime: "asc" },
    }),
    prisma.announcement.findMany({
      take: 3,
      orderBy: { date: "desc" },
    }),
    prisma.attendance.findMany({
      select: { date: true, present: true },
    }),
    prisma.finance.findMany({
      where: { year: 2026 },
      select: { month: true, type: true, amount: true },
    }),
  ]);

  const boys =
    studentSexGroups.find((group) => group.sex === "MALE")?._count ?? 0;
  const girls =
    studentSexGroups.find((group) => group.sex === "FEMALE")?._count ?? 0;

  const attendanceMap = DAY_LABELS.reduce((acc, name) => {
    acc[name] = { name, present: 0, absent: 0 };
    return acc;
  }, {});

  for (const record of attendanceRecords) {
    const dayIndex = new Date(record.date).getDay();
    if (dayIndex >= 1 && dayIndex <= 5) {
      const label = DAY_LABELS[dayIndex - 1];
      if (record.present) {
        attendanceMap[label].present += 1;
      } else {
        attendanceMap[label].absent += 1;
      }
    }
  }

  const attendanceData = DAY_LABELS.map((label) => attendanceMap[label]);

  const financeMap = MONTH_LABELS.reduce((acc, name) => {
    acc[name] = { name, income: 0, expense: 0 };
    return acc;
  }, {});

  for (const entry of financeRecords) {
    if (financeMap[entry.month]) {
      if (entry.type === "INCOME") {
        financeMap[entry.month].income += entry.amount;
      } else if (entry.type === "EXPENSE") {
        financeMap[entry.month].expense += entry.amount;
      }
    }
  }

  const financeData = MONTH_LABELS.map((label) => financeMap[label]);

  const events = rawEvents.map((event) => ({
    id: event.id,
    title: event.title,
    description: event.description,
    time: `${formatTime(event.startTime)} - ${formatTime(event.endTime)}`,
  }));

  return (
    <div className="p-4 flex flex-col md:flex-row gap-4">
      <div className="w-full lg:w-2/3 flex flex-col gap-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StudentCard
            role="student"
            title="Total enrolled students"
            tagText={studentCount.toLocaleString()}
          />
          <StudentCard
            role="parent"
            title="Registered parents"
            tagText={parentCount.toLocaleString()}
          />
          <StudentCard
            role="teacher"
            title="Active teaching staff"
            tagText={teacherCount.toLocaleString()}
          />
          <StudentCard
            role="admin"
            title="System administrators"
            tagText={adminCount.toLocaleString()}
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-4">
          <div className="w-full lg:w-1/3 h-[450px]">
            <DataPiechart boys={boys} girls={girls} />
          </div>
          <div className="w-full lg:w-2/3 h-[450px]">
            <AttendanceChart data={attendanceData} />
          </div>
        </div>

        <div className="w-full h-[500px]">
          <FinanceChart data={financeData} />
        </div>
      </div>

      <div className="w-full lg:w-1/3 flex flex-col gap-8 p-4 rounded-lg">
        <EventCalender events={events} />
        <Announcement items={announcements} />
      </div>
    </div>
  );
}
