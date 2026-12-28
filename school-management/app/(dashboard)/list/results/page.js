import Searchbar from "@/components/ui/searchbar";
import { FaSortAmountDownAlt } from "react-icons/fa";
import { MdOutlineSettingsInputComposite } from "react-icons/md";
import ResultsTableClient from "@/components/ResultsTableClient";
import FormModal from "@/components/FormModal";
import prisma from "@/lib/prisma";
import { ITEM_PER_PAGE } from "@/lib/settings";
import { auth } from "@clerk/nextjs/server";

const ResultsListPage = async ({ searchParams }) => {
  const { sessionClaims } = await auth();
  const role = sessionClaims?.metadata?.role;

  const resolvedSearchParams = await searchParams;
  const { page, ...queryParams } = resolvedSearchParams || {};
  const p = page ? parseInt(page, 10) : 1;

  const query = {};
  let orderBy = { id: "asc" };

  for (const [key, value] of Object.entries(queryParams)) {
    if (value !== undefined && value !== "") {
      switch (key) {
        case "studentId":
          query.studentId = value;
          break;
        case "search":
          query.OR = [
            { exam: { title: { contains: value, mode: "insensitive" } } },
            { assignment: { title: { contains: value, mode: "insensitive" } } },
            {
              student: {
                OR: [
                  { name: { contains: value, mode: "insensitive" } },
                  { surname: { contains: value, mode: "insensitive" } },
                ],
              },
            },
          ];
          break;
        case "sort":
          orderBy = { score: value === "desc" ? "desc" : "asc" };
          break;
        default:
          break;
      }
    }
  }

  const [rawData, count] = await prisma.$transaction([
    prisma.result.findMany({
      where: query,
      include: {
        student: { select: { name: true, surname: true } },
        exam: {
          include: {
            lesson: {
              select: {
                subject: { select: { name: true } },
                class: { select: { name: true } },
                teacher: { select: { name: true, surname: true } },
              },
            },
          },
        },
        assignment: {
          include: {
            lesson: {
              select: {
                subject: { select: { name: true } },
                class: { select: { name: true } },
                teacher: { select: { name: true, surname: true } },
              },
            },
          },
        },
      },
      orderBy,
      take: ITEM_PER_PAGE,
      skip: ITEM_PER_PAGE * (p - 1),
    }),
    prisma.result.count({ where: query }),
  ]);

  const data = rawData
    .map((item) => {
      const assessment = item.exam || item.assignment;
      if (!assessment) return null;
      const isExam = Boolean(item.exam);
      return {
        id: item.id,
        title: assessment.title,
        subject: assessment.lesson?.subject?.name ?? assessment.title,
        className: assessment.lesson?.class?.name ?? "",
        teacher: assessment.lesson?.teacher
          ? `${assessment.lesson.teacher.name} ${assessment.lesson.teacher.surname}`
          : "",
        student: `${item.student.name} ${item.student.surname}`,
        type: isExam ? "Exam" : "Assignment",
        score: item.score,
        date: isExam ? assessment.startTime : assessment.startDate,
      };
    })
    .filter(Boolean);

  return (
    <div className="rounded-md flex-1 m-3 mt-0">
      <div className="flex justify-center md:justify-between items-center p-6">
        <h1 className="hidden md:block text-lg font-semibold">All Results</h1>

        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <div className="w-full">
            <Searchbar placeholder="Search student, exam, or assignment..." />
          </div>

          <div className="relative flex items-center gap-4 self-end">
            <button
              type="button"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer"
              title="Filter results"
            >
              <MdOutlineSettingsInputComposite className="text-base" />
            </button>

            <button
              type="button"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer"
              title="Sort results"
            >
              <FaSortAmountDownAlt className="text-sm" />
            </button>

            {(role === "admin" || role === "teacher") && (
              <FormModal table="result" type="create" />
            )}
          </div>
        </div>
      </div>

      <ResultsTableClient data={data} count={count} page={p} role={role} />
    </div>
  );
};

export default ResultsListPage;
