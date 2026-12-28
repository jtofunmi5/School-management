import Searchbar from "@/components/ui/searchbar";
import { FaSortAmountDownAlt } from "react-icons/fa";
import { MdOutlineSettingsInputComposite } from "react-icons/md";
import AnnouncementsTableClient from "@/components/AnnouncementsTableClient";
import FormModal from "@/components/FormModal";
import prisma from "@/lib/prisma";
import { ITEM_PER_PAGE } from "@/lib/settings";
import { auth } from "@clerk/nextjs/server";

const AnnouncementsListPage = async ({ searchParams }) => {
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
        case "classId":
          query.classId = parseInt(value, 10);
          break;
        case "search":
          query.OR = [
            { title: { contains: value, mode: "insensitive" } },
            { description: { contains: value, mode: "insensitive" } },
            { class: { name: { contains: value, mode: "insensitive" } } },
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
    prisma.announcement.findMany({
      where: query,
      include: {
        class: { select: { name: true } },
      },
      orderBy,
      take: ITEM_PER_PAGE,
      skip: ITEM_PER_PAGE * (p - 1),
    }),
    prisma.announcement.count({ where: query }),
  ]);

  return (
    <div className="rounded-md flex-1 min-w-0 m-3 mt-0">
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 p-4 md:p-6 min-w-0">
        <h1 className="hidden md:block text-lg font-semibold shrink-0">
          Announcements
        </h1>

        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 w-full md:w-auto min-w-0">
          <div className="w-full md:w-64 lg:w-72 min-w-0">
            <Searchbar placeholder="Search announcement by title or class..." />
          </div>

          <div className="relative flex items-center gap-3 self-end md:self-auto shrink-0">
            <button
              type="button"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer shrink-0"
              title="Filter by class"
            >
              <MdOutlineSettingsInputComposite className="text-base" />
            </button>

            <button
              type="button"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer shrink-0"
              title="Sort announcements"
            >
              <FaSortAmountDownAlt className="text-sm" />
            </button>

            {role === "admin" && (
              <FormModal table="announcement" type="create" />
            )}
          </div>
        </div>
      </div>

      <AnnouncementsTableClient data={data} count={count} page={p} role={role} />
    </div>
  );
};

export default AnnouncementsListPage;
