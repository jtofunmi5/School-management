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
        <span className="font-semibold">{item.subject}</span>
        <span className="text-xs text-gray-500">{item.title}</span>
      </div>
    ),
  },
  {
    header: "Class",
    accessor: "className",
    className: "hidden md:table-cell",
  },
  {
    header: "Teacher",
    accessor: "teacher",
    className: "hidden lg:table-cell",
  },
  {
    header: "Student",
    accessor: "student",
    className: "hidden lg:table-cell",
  },
  {
    header: "Type",
    accessor: "type",
    className: "hidden lg:table-cell",
  },
  {
    header: "Score",
    accessor: "score",
    className: "hidden lg:table-cell",
  },
  {
    header: "Date",
    accessor: "date",
    className: "hidden lg:table-cell",
    cell: (item) => <span>{formatDate(item.date)}</span>,
  },
];

export default function ResultsTableClient({ data, count, page, role }) {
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
                <FormModal table="result" type="update" data={item} />
                <FormModal table="result" type="delete" id={item.id} />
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
