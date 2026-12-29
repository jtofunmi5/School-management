import Searchbar from "@/components/ui/searchbar";
import FilterButton from "@/components/FilterButton";
import SortButton from "@/components/SortButton";
import AttendanceTableClient from "@/components/AttendanceTableClient";
import FormModal from "@/components/FormModal";
import prisma from "@/lib/prisma";
import { ITEM_PER_PAGE } from "@/lib/settings";
import { auth } from "@clerk/nextjs/server";

const AttendanceListPage = async ({ searchParams }) => {
  const { sessionClaims } = await auth();
  const role = sessionClaims?.metadata?.role;

  const resolvedSearchParams = await searchParams;
  const { page, ...queryParams } = resolvedSearchParams || {};
  const p = page ? parseInt(page, 10) : 1;

  const query = {};
  let orderBy = { date: "desc" };

  for (const [key, value] of Object.entries(queryParams)) {
    if (value !== undefined && value !== "") {
      switch (key) {
        case "status":
          if (value === "present") query.present = true;
          if (value === "absent") query.present = false;
          break;
        case "search":
          query.OR = [
            {
              student: {
                OR: [
                  { name: { contains: value, mode: "insensitive" } },
                  { surname: { contains: value, mode: "insensitive" } },
                  { username: { contains: value, mode: "insensitive" } },
                ],
              },
            },
            {
              lesson: {
                subject: { name: { contains: value, mode: "insensitive" } },
              },
            },
            {
              lesson: {
                class: { name: { contains: value, mode: "insensitive" } },
              },
            },
          ];
          break;
        case "sort":
          orderBy = { date: value === "asc" ? "asc" : "desc" };
          break;
        default:
          break;
      }
    }
  }

  const [data, count] = await prisma.$transaction([
    prisma.attendance.findMany({
      where: query,
      include: {
        student: { select: { name: true, surname: true, username: true } },
        lesson: {
          select: {
            name: true,
            subject: { select: { name: true } },
            class: { select: { name: true } },
          },
        },
      },
      orderBy,
      take: ITEM_PER_PAGE,
      skip: ITEM_PER_PAGE * (p - 1),
    }),
    prisma.attendance.count({ where: query }),
  ]);

  return (
    <div className="rounded-md flex-1 min-w-0 m-3 mt-0">
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 p-4 md:p-6 min-w-0">
        <h1 className="hidden md:block text-lg font-semibold shrink-0">
          Attendance
        </h1>

        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 w-full md:w-auto min-w-0">
          <div className="w-full md:w-64 lg:w-72 min-w-0">
            <Searchbar placeholder="Search student, subject, or class..." />
          </div>

          <div className="relative flex items-center gap-3 self-end md:self-auto shrink-0">
            <FilterButton
              paramName="status"
              allLabel="All Statuses"
              title="Filter by attendance status"
              options={[
                { value: "present", label: "Present" },
                { value: "absent", label: "Absent" },
              ]}
            />
            <SortButton defaultSort="desc" />
            {(role === "admin" || role === "teacher") && (
              <FormModal table="attendance" type="create" />
            )}
          </div>
        </div>
      </div>

      <AttendanceTableClient data={data} count={count} page={p} role={role} />
    </div>
  );
};

export default AttendanceListPage;
