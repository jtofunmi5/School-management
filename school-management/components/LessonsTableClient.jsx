"use client";

import Table from "@/components/Table";
import Pagination from "@/components/Pagination";
import FormModal from "@/components/FormModal";

const baseColumns = [
  {
    header: "Info",
    accessor: "name",
    cell: (item) => (
      <div className="flex flex-col">
        <span className="font-semibold">{item.subject?.name ?? item.name}</span>
        <span className="text-xs text-gray-500">
          {item.day ? `${item.day.charAt(0)}${item.day.slice(1).toLowerCase()}` : `Lesson #${item.id}`}
        </span>
      </div>
    ),
  },
  {
    header: "Class",
    accessor: "class",
    className: "hidden md:table-cell",
    cell: (item) => <span>{item.class?.name ?? ""}</span>,
  },
  {
    header: "Teacher",
    accessor: "teacher",
    className: "hidden lg:table-cell",
    cell: (item) => (
      <span>
        {item.teacher ? `${item.teacher.name} ${item.teacher.surname}` : ""}
      </span>
    ),
  },
];

export default function LessonsTableClient({ data, count, page, role }) {
  const allColumns = [
    ...baseColumns,
    ...(role === "admin"
      ? [
          {
            header: "Actions",
            accessor: "action",
            cell: (item) => (
              <div className="flex items-center gap-2">
                <FormModal table="lesson" type="update" data={item} />
                <FormModal table="lesson" type="delete" id={item.id} />
              </div>
            ),
          },
        ]
      : []),
  ];

  return (
    <>
      <div className="w-full overflow-x-auto min-w-0">
        <Table columns={allColumns} data={data} />
      </div>
      <Pagination page={page} count={count} />
    </>
  );
}
