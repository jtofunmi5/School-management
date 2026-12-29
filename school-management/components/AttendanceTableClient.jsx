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
    header: "Student",
    accessor: "student",
    cell: (item) => (
      <div className="flex flex-col">
        <span className="font-semibold">
          {item.student ? `${item.student.name} ${item.student.surname}` : ""}
        </span>
        <span className="text-xs text-gray-500">
          {item.student?.username ?? ""}
        </span>
      </div>
    ),
  },
  {
    header: "Lesson",
    accessor: "lesson",
    className: "hidden md:table-cell",
    cell: (item) => (
      <span>{item.lesson?.subject?.name ?? item.lesson?.name ?? ""}</span>
    ),
  },
  {
    header: "Class",
    accessor: "class",
    className: "hidden md:table-cell",
    cell: (item) => <span>{item.lesson?.class?.name ?? ""}</span>,
  },
  {
    header: "Date",
    accessor: "date",
    className: "hidden lg:table-cell",
    cell: (item) => <span>{formatDate(item.date)}</span>,
  },
  {
    header: "Status",
    accessor: "present",
    cell: (item) => (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          item.present
            ? "bg-emerald-100 text-emerald-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {item.present ? "Present" : "Absent"}
      </span>
    ),
  },
];

export default function AttendanceTableClient({ data, count, page, role }) {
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
                <FormModal table="attendance" type="delete" id={item.id} />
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
