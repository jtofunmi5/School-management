import Searchbar from "@/components/ui/searchbar";
import { FaSortAmountDownAlt } from "react-icons/fa";
import { MdOutlineSettingsInputComposite } from "react-icons/md";
import StudentsTableClient from "@/components/StudentsTableClient";
import FormModal from "@/components/FormModal";
import prisma from "@/lib/prisma";
import { ITEM_PER_PAGE } from "@/lib/settings";
import { auth } from "@clerk/nextjs/server";

const StudentsListPage = async ({ searchParams }) => {
  const { sessionClaims } = await auth();
  const role = sessionClaims?.metadata?.role;

  const resolvedSearchParams = await searchParams;
  const { page, ...queryParams } = resolvedSearchParams || {};
  const p = page ? parseInt(page, 10) : 1;

  const query = {};
  let orderBy = { name: "asc" };

  for (const [key, value] of Object.entries(queryParams)) {
    if (value !== undefined && value !== "") {
      switch (key) {
        case "teacherId":
          query.class = {
            lessons: {
              some: {
                teacherId: value,
              },
            },
          };
          break;
        case "classId":
          query.classId = parseInt(value, 10);
          break;
        case "grade":
          query.grade = {
            level: parseInt(value, 10),
          };
          break;
        case "search":
          query.OR = [
            { name: { contains: value, mode: "insensitive" } },
            { surname: { contains: value, mode: "insensitive" } },
            { username: { contains: value, mode: "insensitive" } },
            { email: { contains: value, mode: "insensitive" } },
            { class: { name: { contains: value, mode: "insensitive" } } },
          ];
          break;
        case "sort":
          orderBy = { name: value === "desc" ? "desc" : "asc" };
          break;
        default:
          break;
      }
    }
  }

  const [data, count] = await prisma.$transaction([
    prisma.student.findMany({
      where: query,
      include: {
        class: true,
        grade: true,
        parent: true,
      },
      orderBy,
      take: ITEM_PER_PAGE,
      skip: ITEM_PER_PAGE * (p - 1),
    }),
    prisma.student.count({ where: query }),
  ]);

  return (
    <div className="rounded-md flex-1 m-3 mt-0">
      <div className="flex justify-center md:justify-between items-center p-6">
        <h1 className="hidden md:block text-lg font-semibold">All Students</h1>

        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <div className="w-full">
            <Searchbar placeholder="Search student by name, ID, email, or class..." />
          </div>

          <div className="relative flex items-center gap-4 self-end">
            <button
              type="button"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer"
              title="Filter by grade"
            >
              <MdOutlineSettingsInputComposite className="text-base" />
            </button>

            <button
              type="button"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer"
              title="Sort students"
            >
              <FaSortAmountDownAlt className="text-sm" />
            </button>

            {role === "admin" && <FormModal table="student" type="create" />}
          </div>
        </div>
      </div>

      <StudentsTableClient data={data} count={count} page={p} role={role} />
    </div>
  );
};

export default StudentsListPage;
