import Link from "next/link";
import Searchbar from "@/components/ui/searchbar";
import FilterButton from "@/components/FilterButton";
import SortButton from "@/components/SortButton";
import Pagination from "@/components/Pagination";
import prisma from "@/lib/prisma";
import { ITEM_PER_PAGE } from "@/lib/settings";

const formatDate = (value) => {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(value));
};

const MessagesListPage = async ({ searchParams }) => {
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

  const [messages, count, classOptions] = await prisma.$transaction([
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
    prisma.class.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <div className="rounded-md flex-1 min-w-0 m-3 mt-0">
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 p-4 md:p-6 min-w-0">
        <div className="shrink-0">
          <h1 className="hidden md:block text-lg font-semibold">Messages</h1>
          <p className="hidden md:block text-xs text-gray-500">
            Showing school-wide and class notices from announcements
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 w-full md:w-auto min-w-0">
          <div className="w-full md:w-64 lg:w-72 min-w-0">
            <Searchbar placeholder="Search messages..." />
          </div>

          <div className="relative flex items-center gap-3 self-end md:self-auto shrink-0">
            <FilterButton
              paramName="classId"
              allLabel="All Classes"
              title="Filter by class"
              options={classOptions.map((c) => ({
                value: c.id,
                label: c.name,
              }))}
            />
            <SortButton defaultSort="desc" />
          </div>
        </div>
      </div>

      <div className="px-4 md:px-6 flex flex-col gap-3">
        {messages.length === 0 ? (
          <div className="bg-white rounded-md border border-gray-200 p-6 text-sm text-gray-500">
            No messages found.
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className="bg-white rounded-md border border-gray-200 p-4 flex flex-col gap-1.5 hover:border-amber-300 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-semibold text-gray-800">{msg.title}</h2>
                <span className="text-xs text-gray-500 shrink-0">
                  {formatDate(msg.date)}
                </span>
              </div>
              <p className="text-sm text-gray-600">{msg.description}</p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-medium text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full">
                  {msg.class?.name ?? "All Classes"}
                </span>
                <Link
                  href="/list/announcements"
                  className="text-xs text-gray-500 hover:underline"
                >
                  Manage in Announcements
                </Link>
              </div>
            </div>
          ))
        )}
      </div>

      <Pagination page={p} count={count} />
    </div>
  );
};

export default MessagesListPage;
