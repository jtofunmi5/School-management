"use client";

import Table from "@/components/Table";
import Pagination from "@/components/Pagination";
import FormModal from "@/components/FormModal";

const formatDate = (value) => {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(
    new Date(value)
  );
};

const baseColumns = [
  {
    header: "Subject",
    accessor: "subject",
    cell: (item) => (
      <div className="flex flex-col">
        <span className="font-semibold">
          {item.lesson?.subject?.name ?? item.title}
        </span>
        <span className="text-xs text-gray-500">{item.title}</span>
      </div>
    ),
  },
  {
    header: "Class",
    accessor: "class",
    className: "hidden md:table-cell",
    cell: (item) => <span>{item.lesson?.class?.name ?? ""}</span>,
  },
  {
    header: "Teacher",
    accessor: "teacher",
    className: "hidden lg:table-cell",
    cell: (item) => (
      <span>
        {item.lesson?.teacher
          ? `${item.lesson.teacher.name} ${item.lesson.teacher.surname}`
          : ""}
      </span>
    ),
  },
  {
    header: "Due Date",
    accessor: "dueDate",
    className: "hidden lg:table-cell",
    cell: (item) => <span>{formatDate(item.dueDate)}</span>,
  },
];

export default function AssignmentsTableClient({ data, count, page, role }) {
  const canEdit = role === "admin" || role === "teacher";

  const allColumns = [
    ...baseColumns,
    ...(canEdit
      ? [
          {
            header: "Actions",
            accessor: "action",
            cell: (item) => (
              <div className="flex items-center gap-2">
                <FormModal table="assignment" type="update" data={item} />
                <FormModal table="assignment" type="delete" id={item.id} />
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
