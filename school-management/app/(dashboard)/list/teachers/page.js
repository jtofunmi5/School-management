import Searchbar from "@/components/ui/searchbar";
import FilterButton from "@/components/FilterButton";
import SortButton from "@/components/SortButton";
import TeachersTableClient from "@/components/TeachersTableClient";
import FormModal from "@/components/FormModal";
import prisma from "@/lib/prisma";
import { ITEM_PER_PAGE } from "@/lib/settings";
import { auth } from "@clerk/nextjs/server";

const TeachersListPage = async ({ searchParams }) => {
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
        case "classId":
          query.lessons = {
            some: {
              classId: parseInt(value, 10),
            },
          };
          break;
        case "search":
          query.OR = [
            { name: { contains: value, mode: "insensitive" } },
            { surname: { contains: value, mode: "insensitive" } },
            { username: { contains: value, mode: "insensitive" } },
            { email: { contains: value, mode: "insensitive" } },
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

  const [data, count, classOptions] = await prisma.$transaction([
    prisma.teacher.findMany({
      where: query,
      include: {
        subjects: true,
        classes: true,
      },
      orderBy,
      take: ITEM_PER_PAGE,
      skip: ITEM_PER_PAGE * (p - 1),
    }),
    prisma.teacher.count({ where: query }),
    prisma.class.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <div className="rounded-md flex-1 m-3 mt-0">
      <div className="flex justify-center md:justify-between items-center p-6">
        <h1 className="hidden md:block text-lg font-semibold">All Teachers</h1>

        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <div className="w-full">
            <Searchbar placeholder="Search teacher by name..." />
          </div>

          <div className="relative flex items-center gap-4 self-end">
            <FilterButton
              paramName="classId"
              allLabel="All Classes"
              title="Filter by class"
              options={classOptions.map((c) => ({
                value: c.id,
                label: c.name,
              }))}
            />
            <SortButton defaultSort="asc" />
            {role === "admin" && <FormModal table="teacher" type="create" />}
          </div>
        </div>
      </div>

      <TeachersTableClient data={data} count={count} page={p} role={role} />
    </div>
  );
};

export default TeachersListPage;
