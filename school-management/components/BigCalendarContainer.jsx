import BigCalendar from "@/components/BigCalendar";
import prisma from "@/lib/prisma";

const DAY_INDEX = {
  MONDAY: 0,
  TUESDAY: 1,
  WEDNESDAY: 2,
  THURSDAY: 3,
  FRIDAY: 4,
};

function getMondayOfCurrentWeek() {
  const today = new Date();
  const day = today.getDay(); // 0 = Sun, 1 = Mon, ...
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(today);
  monday.setDate(today.getDate() + diff);
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function projectToCurrentWeek(lesson, monday) {
  const offset = DAY_INDEX[lesson.day] ?? 0;
  const startSrc = new Date(lesson.startTime);
  const endSrc = new Date(lesson.endTime);

  const start = new Date(monday);
  start.setDate(monday.getDate() + offset);
  start.setHours(startSrc.getHours(), startSrc.getMinutes(), 0, 0);

  const end = new Date(monday);
  end.setDate(monday.getDate() + offset);
  end.setHours(endSrc.getHours(), endSrc.getMinutes(), 0, 0);

  return {
    title: lesson.name,
    start,
    end,
  };
}

export default async function BigCalendarContainer({ type, id }) {
  const where =
    type === "teacherId" && id
      ? { teacherId: id }
      : type === "classId" && id
      ? { classId: id }
      : undefined;

  const lessons = await prisma.lesson.findMany({
    where,
    select: {
      name: true,
      day: true,
      startTime: true,
      endTime: true,
    },
  });

  const monday = getMondayOfCurrentWeek();
  const schedule = lessons.map((lesson) =>
    projectToCurrentWeek(lesson, monday)
  );

  return <BigCalendar data={schedule} />;
}
