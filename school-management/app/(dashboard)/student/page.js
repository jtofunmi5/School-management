import Announcement from "@/components/Announcement";
import BigCalendarContainer from "@/components/BigCalendarContainer";
import EventCalender from "@/components/EventCalender";
import prisma from "@/lib/prisma";

const formatTime = (value) =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));

const StudentPage = async () => {
  const rawEvents = await prisma.event.findMany({
    take: 6,
    orderBy: { startTime: "asc" },
  });

  const events = rawEvents.map((event) => ({
    id: event.id,
    title: event.title,
    description: event.description,
    time: `${formatTime(event.startTime)} - ${formatTime(event.endTime)}`,
  }));

  return (
    <div className="p-4 flex flex-col flex-1 min-h-screen xl:flex-row gap-4 w-full">
      <div className="w-full">
        <h1 className="font-semibold text-xl mb-4">Student Schedule</h1>
        <BigCalendarContainer />
      </div>

      <div className="w-full lg:w-1/2 flex flex-col gap-8 p-4 rounded-lg">
        <EventCalender events={events} />
        <Announcement />
      </div>
    </div>
  );
};

export default StudentPage;
